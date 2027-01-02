import { describe, expect, it } from "vitest";

import { isSoftwareRenderer } from "./webgl-capability";

const fakeGl = (
  renderer: unknown,
  options: { extension?: boolean; throws?: boolean } = {},
) =>
  ({
    getExtension: () => {
      if (options.throws) throw new Error("blocked");
      return options.extension === false ? null : { UNMASKED_RENDERER_WEBGL: 0x9246 };
    },
    getParameter: () => renderer,
  }) as unknown as WebGL2RenderingContext;

describe("isSoftwareRenderer", () => {
  it("flags SwiftShader and llvmpipe", () => {
    expect(
      isSoftwareRenderer(
        fakeGl(
          "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)",
        ),
      ),
    ).toBe(true);
    expect(isSoftwareRenderer(fakeGl("llvmpipe (LLVM 17.0.6, 256 bits)"))).toBe(true);
    expect(isSoftwareRenderer(fakeGl("Microsoft Basic Render Driver"))).toBe(true);
    expect(isSoftwareRenderer(fakeGl("Apple Software Renderer"))).toBe(true);
  });

  it("keeps hardware renderers animated", () => {
    expect(isSoftwareRenderer(fakeGl("ANGLE (NVIDIA GeForce RTX 3060)"))).toBe(false);
    expect(isSoftwareRenderer(fakeGl("ANGLE (Intel, Intel(R) Iris(R) Xe Graphics)"))).toBe(false);
  });

  it("defaults to the animated path when detection is unavailable", () => {
    expect(isSoftwareRenderer(fakeGl("SwiftShader", { extension: false }))).toBe(false);
    expect(isSoftwareRenderer(fakeGl("SwiftShader", { throws: true }))).toBe(false);
    expect(isSoftwareRenderer(fakeGl(null))).toBe(false);
    expect(isSoftwareRenderer(fakeGl(0))).toBe(false);
  });
});
