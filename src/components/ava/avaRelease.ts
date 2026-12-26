/** Published AVA macOS disk image. Header and hero download buttons read this. */
export const AVA_RELEASE = {
  version: "0.1.1",
  size: "88 MB",
  url: "https://downloads.camilaescudero.cl/macos/arm64/AVA-0.1.1-arm64.dmg?build=2",
  filename: "AVA-0.1.1-arm64.dmg",
} as const;

/** Env override when a deploy hosts the DMG elsewhere. Empty keeps the published URL. */
export function resolveAvaMacosDownloadUrl(configuredUrl?: string): string {
  const override = (configuredUrl ?? "").trim();
  return override || AVA_RELEASE.url;
}
