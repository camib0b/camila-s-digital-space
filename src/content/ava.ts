export const AVA_ACCESS_EMAIL = "camilaescuderob@gmail.com";
export const AVA_ACCESS_SUBJECT = "AVA";
export const AVA_INTEREST_EMAIL = "camilaescudero@uc.cl";

/** Notarized Apple Silicon build linked from the /ava download button. */
export const AVA_MACOS_DOWNLOAD = {
  version: "0.1.1",
  fileName: "AVA-0.1.1-arm64.dmg",
  url: "https://downloads.camilaescudero.cl/macos/arm64/AVA-0.1.1-arm64.dmg",
  sizeLabel: "88 MB",
} as const;

/** Env override when a deploy hosts the DMG elsewhere. Empty keeps the published URL. */
export function resolveAvaMacosDownloadUrl(configuredUrl?: string): string {
  const override = (configuredUrl ?? "").trim();
  return override || AVA_MACOS_DOWNLOAD.url;
}

// Letter keys match the AVA desktop game controls in camib0b/asiatica-va
// (AVA_V01_cpp/components/GameControls.cpp).
export const AVA_EVENTS = [
  { token: "Goal", shortcut: "F", es: "Gol", en: "Goal" },
  { token: "Shot", shortcut: "D", es: "Tiro", en: "Shot" },
  { token: "PC", shortcut: "R", es: "Corto", en: "PC" },
  { token: "PC Foul", shortcut: "S", es: "Falta de PC", en: "PC Foul" },
  { token: "Card", shortcut: "V", es: "Tarjeta", en: "Card" },
  { token: "Pass", shortcut: "Z", es: "Pase", en: "Pass" },
  { token: "Circle Entry", shortcut: "A", es: "Ingreso área", en: "Circle Entry" },
  { token: "16-yd", shortcut: "Q", es: "16 yd", en: "16-yd" },
  { token: "50-yd", shortcut: "W", es: "50 yd", en: "50-yd" },
  { token: "75-yd", shortcut: "E", es: "75 yd", en: "75-yd" },
  { token: "Turnover", shortcut: "C", es: "Pérdida", en: "Turnover" },
  { token: "Special", shortcut: "X", es: "Special", en: "Special" },
  { token: "PS", shortcut: "B", es: "Penal", en: "PS" },
  { token: "S.O.", shortcut: "N", es: "S.O.", en: "S.O." },
] as const;

export const AVA_TIMELINE_MARKS: { at: number; token: (typeof AVA_EVENTS)[number]["token"] }[] = [
  { at: 5, token: "Circle Entry" },
  { at: 11, token: "Shot" },
  { at: 18, token: "PC" },
  { at: 25, token: "Goal" },
  { at: 32, token: "Turnover" },
  { at: 39, token: "Pass" },
  { at: 45, token: "Card" },
  { at: 52, token: "Circle Entry" },
  { at: 58, token: "Goal" },
];

export const MATCH_MINUTES = 60;

export const AVA_FOLLOW_UPS = [
  { id: "result", es: "Resultado", en: "Result", bodyKey: "ava.follow.result" },
  { id: "zone", es: "Zona", en: "Zone", bodyKey: "ava.follow.zone" },
  { id: "action", es: "Acción", en: "Action type", bodyKey: "ava.follow.action" },
  { id: "notes", es: "Notas", en: "Notes", bodyKey: "ava.follow.notes" },
] as const;

export const AVA_CONCAT_FILES = [
  { id: "q1", name: "Q1.MP4", duration: "17:31", seconds: 1051, quarter: "Q1" },
  { id: "q2", name: "Q2.MP4", duration: "17:28", seconds: 1048, quarter: "Q2" },
  { id: "q3", name: "Q3.MP4", duration: "17:33", seconds: 1053, quarter: "Q3" },
  { id: "card", name: "00004.MTS", duration: "12:04", seconds: 724, quarter: "Q4" },
] as const;

export const AVA_CONCAT_TOTAL_LABEL = "64:36";

/**
 * Lead/lag limits from the AVA desktop app (EventDefaults kMinLeadLagMs / kMaxLeadLagMs).
 * The presentation spin boxes use the same range, a 0.5s step, and a " s" suffix.
 */
export const AVA_CLIP_MINIMUM_LEAD_LAG_MILLISECONDS = 0;
export const AVA_CLIP_MAXIMUM_LEAD_LAG_MILLISECONDS = 60_000;
export const AVA_CLIP_KEYBOARD_STEP_MILLISECONDS = 500;
export const AVA_CLIP_KEYBOARD_LARGE_STEP_MILLISECONDS = 5_000;

/** ClipTrimBar and PresentationQueue refuse a clip shorter than 500ms. */
export const AVA_CLIP_MINIMUM_DURATION_MILLISECONDS = 500;

/** Opening illustration. Labels read −4.0 s / +6.0 s before the visitor drags. */
export const AVA_CLIP_DEFAULT_LEAD_MILLISECONDS = 4_000;
export const AVA_CLIP_DEFAULT_LAG_MILLISECONDS = 6_000;

/**
 * Presentation window half-width. WorkWindow keeps this fixed for the life of a drag:
 * max(25s, max(lead, lag) + 5s). Computed from the defaults so the track does not rescale.
 */
export const AVA_CLIP_WINDOW_HALF_MILLISECONDS = Math.max(
  25_000,
  Math.max(AVA_CLIP_DEFAULT_LEAD_MILLISECONDS, AVA_CLIP_DEFAULT_LAG_MILLISECONDS) + 5_000,
);
