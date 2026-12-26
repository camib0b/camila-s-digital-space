import { describe, expect, it } from "vitest";
import { AVA_RELEASE, resolveAvaMacosDownloadUrl } from "@/components/ava/avaRelease";
import en from "@/i18n/en";
import es from "@/i18n/es";

const PUBLISHED_DMG_URL =
  "https://downloads.camilaescudero.cl/macos/arm64/AVA-0.1.1-arm64.dmg?build=2";

describe("AVA macOS download", () => {
  it("links to the notarized Apple Silicon disk image", () => {
    expect(AVA_RELEASE).toEqual({
      version: "0.1.1",
      size: "88 MB",
      url: PUBLISHED_DMG_URL,
      filename: "AVA-0.1.1-arm64.dmg",
    });
    expect(resolveAvaMacosDownloadUrl()).toBe(PUBLISHED_DMG_URL);
    expect(resolveAvaMacosDownloadUrl("")).toBe(PUBLISHED_DMG_URL);
    expect(resolveAvaMacosDownloadUrl("   ")).toBe(PUBLISHED_DMG_URL);
    expect(resolveAvaMacosDownloadUrl("  https://example.com/AVA.dmg  ")).toBe(
      "https://example.com/AVA.dmg",
    );
  });

  it("names the same release in English and Spanish", () => {
    expect(en["ava.cta.download"]).toBe("Download AVA for Mac");
    expect(es["ava.cta.download"]).toBe("Descargar AVA para Mac");
    expect(en["ava.cta.downloadCompact"]).toBe("Download");
    expect(es["ava.cta.downloadCompact"]).toBe("Descargar");
    expect(en["ava.download.install"]).toContain("88 MB, v0.1.1");
    expect(es["ava.download.install"]).toContain("88 MB, v0.1.1");
    expect(en["ava.download.install"]).toContain("M1–M4");
    expect(es["ava.download.install"]).toContain("M1–M4");
  });
});
