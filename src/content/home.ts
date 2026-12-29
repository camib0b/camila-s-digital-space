import heroAvif960 from "@/assets/home/hero-ava-tagging-960.avif";
import heroAvif1480 from "@/assets/home/hero-ava-tagging-1480.avif";
import heroWebp960 from "@/assets/home/hero-ava-tagging-960.webp";
import heroWebp1480 from "@/assets/home/hero-ava-tagging-1480.webp";
import presentationAvif1280 from "@/assets/ava/presentation-1280.avif";
import presentationAvif1920 from "@/assets/ava/presentation-1920.avif";
import presentationWebp1280 from "@/assets/ava/presentation-1280.webp";
import presentationWebp1920 from "@/assets/ava/presentation-1920.webp";
import carpetaFoldersWebp960 from "@/assets/home/carpeta-folders-960.webp";
import carpetaFoldersWebp1360 from "@/assets/home/carpeta-folders-1360.webp";
import type { TranslationKey } from "@/i18n/types";

export const HOME_EVALS_HREF = "/evals";
export const HOME_CV_HREF = "/cv";
export const HOME_GROWTH_CV_HREF = "/cv/growth";
export const HOME_HOCKEY_CV_HREF = "/cv/hockey";
export const HOME_CARPETA_HREF = "https://carpeta.cl/";

export type HomeShotSource = {
  src: string;
  width: number;
};

export type HomeShot = {
  id: string;
  webp: readonly HomeShotSource[];
  avif?: readonly HomeShotSource[];
  altKey: TranslationKey;
  captionKey?: TranslationKey;
  width: number;
  height: number;
};

/**
 * Single hero artifact. Swap the files and alt key here when a photo or clip
 * replaces the AVA tagging crop.
 */
export const HOME_HERO_ARTIFACT: HomeShot = {
  id: "hero-artifact",
  avif: [
    { src: heroAvif960, width: 960 },
    { src: heroAvif1480, width: 1480 },
  ],
  webp: [
    { src: heroWebp960, width: 960 },
    { src: heroWebp1480, width: 1480 },
  ],
  altKey: "home.hero.artifact.alt",
  width: 1480,
  height: 800,
};

export const HOME_CASE_STUDY_SHOTS: readonly HomeShot[] = [
  {
    id: "ava-presentation",
    avif: [
      { src: presentationAvif1280, width: 1280 },
      { src: presentationAvif1920, width: 1920 },
    ],
    webp: [
      { src: presentationWebp1280, width: 1280 },
      { src: presentationWebp1920, width: 1920 },
    ],
    altKey: "ava.modes.presentation.alt",
    captionKey: "home.caseStudy.presentation.caption",
    width: 1920,
    height: 1213,
  },
  {
    id: "carpeta-folders",
    webp: [
      { src: carpetaFoldersWebp960, width: 960 },
      { src: carpetaFoldersWebp1360, width: 1360 },
    ],
    altKey: "home.caseStudy.carpeta.alt",
    captionKey: "home.caseStudy.carpeta.caption",
    width: 1360,
    height: 716,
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
