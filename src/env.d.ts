declare module '*.bin' {
  const dataURL: string;
  export default dataURL;
}
declare module '*.glsl' {
  const shader: string;
  export default shader;
}
interface HTMLElement {
  webkitRequestFullscreen?: () => Promise<void>;
}
interface Document {
  webkitExitFullscreen?: () => Promise<void>;
  webkitFullscreenElement?: Element;
}
