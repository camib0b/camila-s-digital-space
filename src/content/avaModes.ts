import type { TranslationKey } from "@/i18n/types";

/**
 * Product screenshots on /ava.
 * `src` is the basename of files in src/assets/ava/: `tagging-640.avif`,
 * `tagging-640.webp`, and the same pair at 1280, 1920, and 2560.
 */
export interface AvaModeMediaItem {
  src: string;
  altKey: TranslationKey;
  captionKey?: TranslationKey;
  width?: number;
  height?: number;
}

/** macOS window crop, including the #070708 gutter. */
const DEFAULT_SHOT_WIDTH = 2972;
const DEFAULT_SHOT_HEIGHT = 1878;

/** Exported-clip crop. Wider than the desktop window. */
const EXPORTED_CLIP_WIDTH = 3164;
const EXPORTED_CLIP_HEIGHT = 1878;

const SHOT_WIDTHS = [640, 1280, 1920, 2560] as const;
type ShotWidth = (typeof SHOT_WIDTHS)[number];

export interface AvaModeShotSources {
  640: string;
  1280: string;
  1920: string;
  2560: string;
}

export interface ResolvedAvaModeMedia {
  src: string;
  altKey: TranslationKey;
  captionKey?: TranslationKey;
  width: number;
  height: number;
  avif: AvaModeShotSources;
  webp: AvaModeShotSources;
}

const avaShotUrls = import.meta.glob("../assets/ava/*.{avif,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

function shotFileUrl(basename: string, width: ShotWidth, extension: "avif" | "webp"): string {
  const fileName = `${basename}-${width}.${extension}`;
  const match = Object.entries(avaShotUrls).find(([path]) => path.endsWith(`/${fileName}`));
  if (!match) {
    throw new Error(`AVA mode screenshot "${basename}" is missing src/assets/ava/${fileName}.`);
  }
  return match[1];
}

function sourcesFor(basename: string, extension: "avif" | "webp"): AvaModeShotSources {
  return {
    640: shotFileUrl(basename, 640, extension),
    1280: shotFileUrl(basename, 1280, extension),
    1920: shotFileUrl(basename, 1920, extension),
    2560: shotFileUrl(basename, 2560, extension),
  };
}

export function resolveAvaModeMedia(item: AvaModeMediaItem): ResolvedAvaModeMedia {
  return {
    src: item.src,
    altKey: item.altKey,
    captionKey: item.captionKey,
    width: item.width ?? DEFAULT_SHOT_WIDTH,
    height: item.height ?? DEFAULT_SHOT_HEIGHT,
    avif: sourcesFor(item.src, "avif"),
    webp: sourcesFor(item.src, "webp"),
  };
}

export const AVA_TAGGING_SHOT: AvaModeMediaItem = {
  src: "tagging",
  altKey: "ava.modes.tagging.alt",
};

export const AVA_PRESENTATION_SHOT: AvaModeMediaItem = {
  src: "presentation",
  altKey: "ava.modes.presentation.alt",
};

export const AVA_EXPORTED_CLIP: AvaModeMediaItem = {
  src: "export",
  altKey: "ava.export.clipAlt",
  width: EXPORTED_CLIP_WIDTH,
  height: EXPORTED_CLIP_HEIGHT,
};

for (const item of [AVA_TAGGING_SHOT, AVA_PRESENTATION_SHOT, AVA_EXPORTED_CLIP]) {
  resolveAvaModeMedia(item);
}
