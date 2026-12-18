import { describe, expect, it } from "vitest";
import { AVA_MACOS_DOWNLOAD, resolveAvaMacosDownloadUrl } from "@/content/ava";
import en from "@/i18n/en";
import es from "@/i18n/es";

const PUBLISHED_DMG_URL =
  "https://downloads.camilaescudero.cl/macos/arm64/AVA-0.1.1-arm64.dmg";

function downloadMeta(platform: string): string {
  return `v${AVA_MACOS_DOWNLOAD.version} · ${platform} · ${AVA_MACOS_DOWNLOAD.sizeLabel}`;
}

describe("AVA macOS download", () => {
  it("links to the notarized Apple Silicon disk image", () => {
    expect(AVA_MACOS_DOWNLOAD).toEqual({
      version: "0.1.1",
      fileName: "AVA-0.1.1-arm64.dmg",
      url: PUBLISHED_DMG_URL,
      sizeLabel: "88 MB",
    });
    expect(resolveAvaMacosDownloadUrl()).toBe(PUBLISHED_DMG_URL);
    expect(resolveAvaMacosDownloadUrl("")).toBe(PUBLISHED_DMG_URL);
    expect(resolveAvaMacosDownloadUrl("   ")).toBe(PUBLISHED_DMG_URL);
    expect(resolveAvaMacosDownloadUrl("  https://example.com/AVA.dmg  ")).toBe(
      "https://example.com/AVA.dmg",
    );
  });

  it("names the same release in English and Spanish", () => {
    expect(en["ava.cta.download"]).toBe("Download AVA for macOS");
    expect(es["ava.cta.download"]).toBe("Descargar AVA para macOS");
    expect(downloadMeta(en["ava.download.platform"])).toBe(
      "v0.1.1 · macOS 12+ (Apple Silicon) · 88 MB",
    );
    expect(downloadMeta(es["ava.download.platform"])).toBe(
      "v0.1.1 · macOS 12 o posterior (Apple Silicon) · 88 MB",
    );
  });
});
