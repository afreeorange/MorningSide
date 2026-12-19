import AppKit
import WebKit

final class Wallpaper: NSObject, NSApplicationDelegate, NSWindowDelegate {
    let status = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
    let window = NSWindow(contentRect: .zero, styleMask: .borderless, backing: .buffered, defer: false)
    let scene = WKWebView()

    func applicationDidFinishLaunching(_ notification: Notification) {
        status.button?.image = NSImage(systemSymbolName: "building.columns", accessibilityDescription: "MorningSide")
        let menu = NSMenu()
        menu.addItem(withTitle: "Customize…", action: #selector(customize), keyEquivalent: ",")
        menu.addItem(withTitle: "Next View", action: #selector(nextView), keyEquivalent: "")
        menu.addItem(withTitle: "Pause or Resume", action: #selector(togglePlayback), keyEquivalent: "")
        menu.addItem(.separator())
        menu.addItem(withTitle: "Quit MorningSide", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        status.menu = menu

        window.delegate = self
        window.contentView = scene
        showDesktop()
        let page = Bundle.main.url(forResource: "index", withExtension: "html")!
        scene.loadFileURL(page, allowingReadAccessTo: page.deletingLastPathComponent())
    }

    func showDesktop() {
        window.styleMask = .borderless
        window.level = NSWindow.Level(rawValue: Int(CGWindowLevelForKey(.desktopWindow)) + 1)
        window.collectionBehavior = [.canJoinAllSpaces, .stationary, .ignoresCycle]
        window.ignoresMouseEvents = true
        window.setFrame(NSScreen.screens[0].frame, display: true)
        window.orderFrontRegardless()
    }

    func applicationDidChangeScreenParameters(_ notification: Notification) {
        if window.ignoresMouseEvents { showDesktop() }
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

    @objc func nextView() { scene.evaluateJavaScript("document.getElementById('view').click()") }
    @objc func togglePlayback() { scene.evaluateJavaScript("document.getElementById('run').click()") }
}

let app = NSApplication.shared
let wallpaper = Wallpaper()
app.delegate = wallpaper
app.run()
