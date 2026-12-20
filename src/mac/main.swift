import AppKit
import WebKit
import IOKit.ps

enum EnergySaver: String, CaseIterable {
    case automatic = "Automatic"
    case always = "Always"
    case never = "Never"

    static var selected: EnergySaver {
        get { EnergySaver(rawValue: UserDefaults.standard.string(forKey: "EnergySaver") ?? "") ?? .automatic }
        set { UserDefaults.standard.set(newValue.rawValue, forKey: "EnergySaver") }
    }

    var enabled: Bool {
        switch self {
        case .always: return true
        case .never: return false
        case .automatic:
            if ProcessInfo.processInfo.isLowPowerModeEnabled { return true }
            guard let info = IOPSCopyPowerSourcesInfo()?.takeRetainedValue() else { return false }
            return IOPSGetProvidingPowerSourceType(info).takeUnretainedValue() as String == kIOPSBatteryPowerValue
        }
    }
}

struct MenuEntry: Decodable {
    let title, id, value, max: String?
    let checked: Bool?
    let children: [MenuEntry]?
}

final class Desktop: NSObject, NSWindowDelegate, WKNavigationDelegate {
    let window = NSWindow(contentRect: .zero, styleMask: .borderless, backing: .buffered, defer: false)
    let scene: WKWebView
    let persistent: Bool
    private var lastPower: (visible: Bool, saving: Bool)?

    init(persistent: Bool) {
        self.persistent = persistent
        let config = WKWebViewConfiguration()
        // Separate preference stores prevent a reset or reload affecting another Space.
        if !persistent { config.websiteDataStore = .nonPersistent() }
        config.mediaTypesRequiringUserActionForPlayback = []
        let script = Bundle.main.url(forResource: "menu", withExtension: "js")!
        config.userContentController.addUserScript(WKUserScript(
            source: try! String(contentsOf: script, encoding: .utf8),
            injectionTime: .atDocumentStart, forMainFrameOnly: true))
        scene = WKWebView(frame: .zero, configuration: config)
        super.init()
        window.isReleasedWhenClosed = false
        window.delegate = self
        scene.navigationDelegate = self
        window.contentView = scene
        showDesktop()
        let page = Bundle.main.url(forResource: "index", withExtension: "html")!
        scene.loadFileURL(page, allowingReadAccessTo: page.deletingLastPathComponent())
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        lastPower = nil
        updatePower()
    }

    func windowDidChangeOcclusionState(_ notification: Notification) {
        updatePower()
    }

    func updatePower() {
        let visible = window.isOnActiveSpace && window.occlusionState.contains(.visible)
        let saving = EnergySaver.selected.enabled
        if let lastPower, lastPower == (visible, saving) { return }
        lastPower = (visible, saving)
        scene.callAsyncJavaScript("window.setWallpaperPower?.(visible, saving)",
            arguments: ["visible": visible, "saving": saving], in: nil, in: .page)
    }

    func resizeDesktop() {
        if window.ignoresMouseEvents, let screen = NSScreen.screens.first {
            window.setFrame(screen.frame, display: true)
        }
    }

    func showDesktop() {
        window.styleMask = .borderless
        window.level = NSWindow.Level(rawValue: Int(CGWindowLevelForKey(.desktopWindow)) + 1)
        window.collectionBehavior = [.stationary, .ignoresCycle]
        window.ignoresMouseEvents = true
        resizeDesktop()
        window.orderFrontRegardless()
    }

    @objc func customize() {
        window.collectionBehavior = []
        window.level = .normal
        window.styleMask = [.titled, .closable, .resizable]
        window.title = "MorningSide — Close to return to the desktop"
        window.ignoresMouseEvents = false
        let frame = NSScreen.screens[0].visibleFrame
        window.setFrame(frame.insetBy(dx: frame.width / 10, dy: frame.height / 10), display: true)
        scene.evaluateJavaScript("document.documentElement.classList.add('editing')")
        NSApp.activate(ignoringOtherApps: true)
        window.makeKeyAndOrderFront(nil)
    }

    func windowShouldClose(_ sender: NSWindow) -> Bool {
        scene.evaluateJavaScript("document.documentElement.classList.remove('editing')")
        showDesktop()
        return false
    }

    func apply(_ id: String, _ value: String = "") {
        scene.callAsyncJavaScript("window.wallpaperAction(id, value)",
            arguments: ["id": id, "value": value], in: nil, in: .page)
    }

    @objc func selectItem(_ item: NSMenuItem) {
        guard let entry = item.representedObject as? MenuEntry, let id = entry.id else { return }
        apply(id, entry.value ?? "")
    }

    func populate(_ menu: NSMenu, _ entries: [MenuEntry]) {
        for entry in entries {
            guard let title = entry.title else { menu.addItem(.separator()); continue }
            let item = menu.addItem(withTitle: title, action: nil, keyEquivalent: "")
            if let children = entry.children {
                let submenu = NSMenu(title: title)
                populate(submenu, children)
                item.submenu = submenu
            } else if let id = entry.id {
                item.target = self
                item.action = #selector(selectItem)
                item.representedObject = entry
                item.state = entry.checked == true ? .on : .off
                if let max = entry.max, let limit = Double(max) {
                    let slider = NSSlider(value: Double(entry.value ?? "") ?? 0, minValue: 0,
                                          maxValue: limit, target: self, action: #selector(slide))
                    slider.identifier = NSUserInterfaceItemIdentifier(id)
                    slider.isContinuous = true
                    item.view = row(title, slider)
                    updateLabel(slider)
                } else if id == "date" {
                    let picker = NSDatePicker()
                    picker.datePickerStyle = .clockAndCalendar
                    picker.datePickerElements = .yearMonthDay
                    picker.minDate = Self.date.date(from: "2000-01-01")
                    picker.maxDate = Self.date.date(from: "2099-12-31")
                    picker.dateValue = Self.date.date(from: entry.value ?? "") ?? Date()
                    picker.target = self
                    picker.action = #selector(changeDate)
                    item.view = row(title, picker)
                }
            }
        }
    }

    static let date: DateFormatter = {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.dateFormat = "yyyy-MM-dd"
        return formatter
    }()

    func row(_ title: String, _ control: NSControl) -> NSView {
        control.setAccessibilityLabel(title)
        control.sizeToFit()
        let width = max(206, control.frame.width)
        let container = NSView(frame: NSRect(x: 0, y: 0, width: width + 32, height: control.frame.height + 34))
        let label = NSTextField(labelWithString: title)
        label.frame = NSRect(x: 16, y: control.frame.height + 10, width: width, height: 18)
        control.frame = NSRect(x: 16, y: 6, width: width, height: control.frame.height)
        container.addSubview(label)
        container.addSubview(control)
        return container
    }

    func updateLabel(_ slider: NSSlider) {
        let value = slider.integerValue
        let label = slider.superview?.subviews.first as? NSTextField
        switch slider.identifier?.rawValue {
        case "clock":
            let hour = value / 60
            let time = String(format: "%d:%02d", (hour + 11) % 12 + 1, value % 60)
            label?.stringValue = "New York · \(time) \(hour < 12 ? "AM" : "PM")"
        case "level": label?.stringValue = "Volume · \(value)%"
        default: label?.stringValue = "People · \(value)"
        }
    }

    @objc func slide(_ slider: NSSlider) {
        updateLabel(slider)
        apply(slider.identifier!.rawValue, String(slider.integerValue))
    }

    @objc func changeDate(_ picker: NSDatePicker) {
        apply("date", Self.date.string(from: picker.dateValue))
    }
}

final class Wallpaper: NSObject, NSApplicationDelegate {
    let status = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
    var desktops: [Desktop] = []
    var current: Desktop? { desktops.first { $0.window.isOnActiveSpace } }

    func applicationDidFinishLaunching(_ notification: Notification) {
        status.button?.image = NSImage(systemSymbolName: "building.columns", accessibilityDescription: "MorningSide")
        status.button?.target = self
        status.button?.action = #selector(openMenu)
        NSWorkspace.shared.notificationCenter.addObserver(self, selector: #selector(refreshPower),
            name: NSWorkspace.activeSpaceDidChangeNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(refreshPower),
            name: .NSProcessInfoPowerStateDidChange, object: nil)
        if let source = IOPSNotificationCreateRunLoopSource({ context in
            guard let context else { return }
            Unmanaged<Wallpaper>.fromOpaque(context).takeUnretainedValue().refreshPower()
        }, Unmanaged.passUnretained(self).toOpaque())?.takeRetainedValue() {
            CFRunLoopAddSource(CFRunLoopGetMain(), source, .commonModes)
        }
        enable()
    }

    @objc func refreshPower() {
        desktops.forEach { $0.updatePower() }
    }

    @objc func changeSaver(_ item: NSMenuItem) {
        guard let mode = EnergySaver(rawValue: item.title) else { return }
        EnergySaver.selected = mode
        refreshPower()
    }

    func applicationDidChangeScreenParameters(_ notification: Notification) {
        desktops.forEach { $0.resizeDesktop() }
    }

    @objc func enable() {
        guard current == nil else { return }
        desktops.append(Desktop(persistent: !desktops.contains { $0.persistent }))
    }

    @objc func removeWallpaper(_ item: NSMenuItem) {
        guard let desktop = item.representedObject as? Desktop, desktop === current else { return }
        desktop.window.orderOut(nil)
        desktops.removeAll { $0 === desktop }
    }

    @objc func openMenu() {
        guard let desktop = current else { return present(nil, []) }
        desktop.scene.evaluateJavaScript("JSON.stringify(window.wallpaperMenu())") { [weak self] result, _ in
            guard let self, desktop === self.current else { return }
            let data = Data(((result as? String) ?? "").utf8)
            let entries = try? JSONDecoder().decode([MenuEntry].self, from: data)
            self.present(desktop, entries ?? [])
        }
    }

    func present(_ desktop: Desktop?, _ entries: [MenuEntry]) {
        guard let button = status.button else { return }
        let menu = NSMenu()
        if let desktop {
            if entries.isEmpty {
                menu.addItem(withTitle: "Scene controls unavailable", action: nil, keyEquivalent: "")
            }
            desktop.populate(menu, entries)
            menu.addItem(.separator())
            menu.addItem(withTitle: "Change Camera View…", action: #selector(Desktop.customize), keyEquivalent: ",").target = desktop
            let remove = menu.addItem(withTitle: "Remove Wallpaper from This Space",
                                      action: #selector(removeWallpaper), keyEquivalent: "")
            remove.target = self
            remove.representedObject = desktop
        } else {
            menu.addItem(withTitle: "Set Wallpaper on This Space", action: #selector(enable), keyEquivalent: "").target = self
        }
        menu.addItem(.separator())
        let saver = NSMenu(title: "Energy Saver")
        let selected = EnergySaver.selected
        saver.addItem(withTitle: selected.enabled ? "Up to 15 fps · 75% scale" : "Up to 32 fps · Full resolution",
                      action: nil, keyEquivalent: "")
        for mode in EnergySaver.allCases {
            let option = saver.addItem(withTitle: mode.rawValue, action: #selector(changeSaver), keyEquivalent: "")
            option.target = self
            option.state = selected == mode ? .on : .off
        }
        menu.addItem(withTitle: saver.title, action: nil, keyEquivalent: "").submenu = saver
        menu.addItem(withTitle: "Quit MorningSide", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        menu.popUp(positioning: nil, at: NSPoint(x: 0, y: button.bounds.maxY), in: button)
    }
}

let app = NSApplication.shared
let wallpaper = Wallpaper()
app.delegate = wallpaper
app.run()
