import taggingAvif1280 from "@/assets/ava/tagging-1280.avif";
import taggingAvif1920 from "@/assets/ava/tagging-1920.avif";
import taggingWebp1280 from "@/assets/ava/tagging-1280.webp";
import taggingWebp1920 from "@/assets/ava/tagging-1920.webp";
import presentationAvif1280 from "@/assets/ava/presentation-1280.avif";
import presentationAvif1920 from "@/assets/ava/presentation-1920.avif";
import presentationWebp1280 from "@/assets/ava/presentation-1280.webp";
import presentationWebp1920 from "@/assets/ava/presentation-1920.webp";
import carpetaWebp1280 from "@/assets/projects/carpeta-cl-1280.webp";
import carpetaWebp1920 from "@/assets/projects/carpeta-cl-1920.webp";
import type { TranslationKey } from "@/i18n/types";

/** Shared AVA window crop. Home shots use this ratio so the three frames match. */
export const HOME_SHOT_WIDTH = 2972;
export const HOME_SHOT_HEIGHT = 1878;

export const HOME_EVALS_HREF = "/evals";
export const HOME_CV_HREF = "/cv";
export const HOME_GROWTH_CV_HREF = "/cv/growth";
export const HOME_HOCKEY_CV_HREF = "/cv/hockey";
export const HOME_CARPETA_HREF = "https://carpeta.cl/";

export type HomeShotSources = {
  avif1280?: string;
  avif1920?: string;
  webp1280: string;
  webp1920: string;
};

export type HomeShot = {
  id: string;
  sources: HomeShotSources;
  altKey: TranslationKey;
  width: number;
  height: number;
};

/**
 * Single hero artifact. Swap the files and alt key here when a photo or clip
 * replaces the AVA tagging screenshot.
 */
export const HOME_HERO_ARTIFACT: HomeShot = {
  id: "hero-artifact",
  sources: {
    avif1280: taggingAvif1280,
    avif1920: taggingAvif1920,
    webp1280: taggingWebp1280,
    webp1920: taggingWebp1920,
  },
  altKey: "ava.modes.tagging.alt",
  width: HOME_SHOT_WIDTH,
  height: HOME_SHOT_HEIGHT,
};

export const HOME_CASE_STUDY_SHOTS: readonly HomeShot[] = [
  {
    id: "ava-tagging",
    sources: {
      avif1280: taggingAvif1280,
      avif1920: taggingAvif1920,
      webp1280: taggingWebp1280,
      webp1920: taggingWebp1920,
    },
    altKey: "ava.modes.tagging.alt",
    width: HOME_SHOT_WIDTH,
    height: HOME_SHOT_HEIGHT,
  },
  {
    id: "ava-presentation",
    sources: {
      avif1280: presentationAvif1280,
      avif1920: presentationAvif1920,
      webp1280: presentationWebp1280,
      webp1920: presentationWebp1920,
    },
    altKey: "ava.modes.presentation.alt",
    width: HOME_SHOT_WIDTH,
    height: HOME_SHOT_HEIGHT,
  },
  {
    id: "carpeta-cl",
    sources: {
      webp1280: carpetaWebp1280,
      webp1920: carpetaWebp1920,
    },
    altKey: "home.caseStudy.carpeta.alt",
    width: HOME_SHOT_WIDTH,
    height: HOME_SHOT_HEIGHT,
  },
];

export type HomeHockeyFact = {
  id: string;
  textKey: TranslationKey;
  href?: string;
  destinationKey?: TranslationKey;
};

export const homeHockeyFacts: readonly HomeHockeyFact[] = [
  {
    id: "player",
    textKey: "hockey.player.fact",
    href: "https://atn.fehoch.cl/en/players/54338395",
    destinationKey: "hockey.player.destination",
  },
  {
    id: "fehoch",
    textKey: "hockey.fehoch.fact",
  },
  {
    id: "clubUcVideo",
    textKey: "hockey.clubUc.videoFact",
  },
  {
    id: "nationalVideo",
    textKey: "hockey.national.videoFact",
  },
];

export type HomeEarlierRoleId = "finapsys" | "a3" | "visionary";

export const homeEarlierRoleIds: readonly HomeEarlierRoleId[] = ["finapsys", "a3", "visionary"];

export type HomeSmallTool = {
  id: string;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  destinationKey: TranslationKey;
  link:
    | { kind: "internal"; path: string; fullPage?: boolean }
    | { kind: "external"; url: string };
};

export const homeSmallTools: readonly HomeSmallTool[] = [
  {
    id: "capital",
    titleKey: "personalProjects.capital.title",
    descriptionKey: "personalProjects.capital",
    destinationKey: "personalProjects.capital.destination",
    link: { kind: "internal", path: "/capital" },
  },
  {
    id: "concat",
    titleKey: "personalProjects.concat.title",
    descriptionKey: "personalProjects.concat",
    destinationKey: "personalProjects.concat.destination",
    link: { kind: "internal", path: "/concat" },
  },
  {
    id: "xml-viz",
    titleKey: "personalProjects.xmlViz.title",
    descriptionKey: "personalProjects.xmlViz",
    destinationKey: "personalProjects.xmlViz.destination",
    link: { kind: "internal", path: "/xml/", fullPage: true },
  },
];
