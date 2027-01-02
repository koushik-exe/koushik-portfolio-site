/**
 * Detect a software WebGL rasterizer (SwiftShader, llvmpipe, Microsoft Basic
 * Render Driver, Apple Software Renderer ...).
 *
 * Decorative WebGL scenes (the page Grainient, the home lanyard) are costly
 * full-frame effects; on a CPU rasterizer they starve scrolling and even
 * delayed preference changes. Those scenes fall back to their existing static
 * frame path when this returns true.
 *
 * Returns false when the debug renderer extension is unavailable (for example
 * Firefox with fingerprinting protection), so the animated path stays the
 * default.
 */
const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i;

export function isSoftwareRenderer(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
): boolean {
  try {
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    if (!info) return false;
    const renderer = gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
    return typeof renderer === "string" && SOFTWARE_RENDERER.test(renderer);
  } catch {
    return false;
  }
}
