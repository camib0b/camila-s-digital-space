import type { TranslationKey } from "@/i18n/types";

export const EVALS_INDEX_PATH = "/evals";
export const AVA_PRODUCT_PATH = "/ava";
export const AVA_GAME_METADATA_SLUG = "ava-game-metadata";

export type EvalVerdict = "hold";

export type EvalSuiteSummary = {
  slug: string;
  titleKey: TranslationKey;
  dateKey: TranslationKey;
  verdict: EvalVerdict;
  verdictKey: TranslationKey;
  sampleSize: number;
  teamAccuracy: string;
  medianLatencyMs: string;
  runCostLabel: string;
};

export type EvalComparisonColumn = {
  id: "jev-1.16.0" | "jev-1.14.0" | "grok-4.20";
  modelKey: TranslationKey;
  roleKey: TranslationKey;
  homeAwayNormalized: string;
  homeAwayExact: string;
  dateExact: string;
  dateExactDatedNames: string;
  datePlusMinusOneDay: string;
  medianLatency: string;
  runCost: string;
  unitCostPerMatch: string;
  errors: string;
};

export type EvalSensitivityRow = {
  variant: "jev-raw" | "jev-raw-reversed" | "jev-preprocessed" | "jev-raw-noaliases";
  baselineNormalized: string;
  candidateNormalized: string;
  noteKey: TranslationKey;
};

export type EvalPerItemRow = {
  id: string;
  fileName: string;
  truth: string;
  predJev114: string;
  predJev116: string;
  predGrok420: string;
  bothNormFlip: "right->right" | "wrong->wrong";
  homeConf114: string;
  homeConf116: string;
  awayConf114: string;
  awayConf116: string;
  grokBothNormalized: boolean;
};

export type EvalArtifact = {
  fileName: string;
  href: string;
  labelKey: TranslationKey;
};

export const evalSuites: EvalSuiteSummary[] = [
  {
    slug: AVA_GAME_METADATA_SLUG,
    titleKey: "evals.suite.avaGameMetadata.title",
    dateKey: "evals.suite.avaGameMetadata.date",
    verdict: "hold",
    verdictKey: "evals.verdict.hold",
    sampleSize: 16,
    teamAccuracy: "14/16",
    medianLatencyMs: "114.5 ms",
    runCostLabel: "$0.00072–$0.00143",
  },
];

export const avaGameMetadataComparison: EvalComparisonColumn[] = [
  {
    id: "jev-1.16.0",
    modelKey: "evals.model.typesafeJev116",
    roleKey: "evals.detail.role.newRun",
    homeAwayNormalized: "14/16",
    homeAwayExact: "14/16",
    dateExact: "8/16",
    dateExactDatedNames: "8/9",
    datePlusMinusOneDay: "8/16",
    medianLatency: "114.5 ms",
    runCost: "$0.00072 promo / $0.00143 std",
    unitCostPerMatch: "$0.000045–$0.000089/match",
    errors: "0",
  },
  {
    id: "jev-1.14.0",
    modelKey: "evals.model.typesafeJev114",
    roleKey: "evals.detail.role.baseline",
    homeAwayNormalized: "14/16",
    homeAwayExact: "14/16",
    dateExact: "8/16",
    dateExactDatedNames: "8/9",
    datePlusMinusOneDay: "9/16",
    medianLatency: "113.0 ms",
    runCost: "$0.00143",
    unitCostPerMatch: "$0.000089/match",
    errors: "0",
  },
  {
    id: "grok-4.20",
    modelKey: "evals.model.xaiGrok420",
    roleKey: "evals.detail.role.avaDefault",
    homeAwayNormalized: "10/16",
    homeAwayExact: "3/16",
    dateExact: "6/16",
    dateExactDatedNames: "6/9",
    datePlusMinusOneDay: "6/16",
    medianLatency: "664.0 ms",
    runCost: "$0.00549",
    unitCostPerMatch: "$0.000343/match",
    errors: "0",
  },
];

export const avaGameMetadataSensitivity: EvalSensitivityRow[] = [
  {
    variant: "jev-raw",
    baselineNormalized: "14/16",
    candidateNormalized: "14/16",
    noteKey: "evals.detail.sensitivity.unchanged",
  },
  {
    variant: "jev-raw-reversed",
    baselineNormalized: "14/16",
    candidateNormalized: "14/16",
    noteKey: "evals.detail.sensitivity.unchanged",
  },
  {
    variant: "jev-preprocessed",
    baselineNormalized: "14/16",
    candidateNormalized: "14/16",
    noteKey: "evals.detail.sensitivity.unchanged",
  },
  {
    variant: "jev-raw-noaliases",
    baselineNormalized: "3/16",
    candidateNormalized: "8/16",
    noteKey: "evals.detail.sensitivity.noaliases",
  },
];

export const avaGameMetadataPerItem: EvalPerItemRow[] = [
  {
    id: "cogs-pwcc-2026-04-25",
    fileName: "F3 COGS vs PWCC 24.04.26.mov",
    truth: "COGS / PWCC / 2026-04-25",
    predJev114: "COGS / PWCC / 2026-04-26",
    predJev116: "COGS / PWCC / 2024-04-26",
    predGrok420: "F3 COGS / PWCC / 2024-04-26",
    bothNormFlip: "right->right",
    homeConf114: "0.82",
    homeConf116: "1.0",
    awayConf114: "1.0",
    awayConf116: "1.0",
    grokBothNormalized: false,
  },
  {
    id: "ogi-or-2026-04-25",
    fileName: "Old girls vs Old reds.mov",
    truth: "Old Girls / Old Reds / 2026-04-25",
    predJev114: "Old Girls / Old Reds / None",
    predJev116: "Old Girls / Old Reds / None",
    predGrok420: "Old girls / Old reds / None",
    bothNormFlip: "right->right",
    homeConf114: "0.99",
    homeConf116: "1.0",
    awayConf114: "1.0",
    awayConf116: "1.0",
    grokBothNormalized: true,
  },
  {
    id: "cogs-ucb-2026-05-16",
    fileName: "COGS vs Catolica B 16.05.26.mp4",
    truth: "COGS / UC Primera B / 2026-05-16",
    predJev114: "COGS / UC Primera B / 2026-05-16",
    predJev116: "COGS / UC Primera B / 2026-05-16",
    predGrok420: "COGS / Catolica B / 2016-05-26",
    bothNormFlip: "right->right",
    homeConf114: "1.0",
    homeConf116: "1.0",
    awayConf114: "0.97",
    awayConf116: "1.0",
    grokBothNormalized: true,
  },
  {
    id: "mqa-ogi-2026-05-16",
    fileName: "20260516 MA vs Old Girls.mov",
    truth: "Manquehue / Old Girls / 2026-05-16",
    predJev114: "Manquehue / Old Girls / 2026-05-16",
    predJev116: "Manquehue / Old Girls / 2026-05-16",
    predGrok420: "MA / Old Girls / 2026-05-16",
    bothNormFlip: "right->right",
    homeConf114: "0.99",
    homeConf116: "1.0",
    awayConf114: "1.0",
    awayConf116: "1.0",
    grokBothNormalized: true,
  },
  {
    id: "mqa-ucb-2026-05-28",
    fileName: "20260528 MA vs UCB.mov",
    truth: "Manquehue / UC Primera B / 2026-05-28",
    predJev114: "Manquehue / UC Primera B / 2026-05-28",
    predJev116: "Manquehue / UC Primera B / 2026-05-28",
    predGrok420: "MA / UCB / 2026-05-28",
    bothNormFlip: "right->right",
    homeConf114: "0.99",
    homeConf116: "1.0",
    awayConf114: "0.99",
    awayConf116: "1.0",
    grokBothNormalized: true,
  },
  {
    id: "or-ucb-2026-05-30",
    fileName: "Old reds - UC B.MP4",
    truth: "Old Reds / UC Primera B / 2026-05-30",
    predJev114: "Old Reds / UC Primera B / None",
    predJev116: "Old Reds / UC Primera B / None",
    predGrok420: "None / None / None",
    bothNormFlip: "right->right",
    homeConf114: "0.79",
    homeConf116: "0.99",
    awayConf114: "0.7",
    awayConf116: "0.99",
    grokBothNormalized: false,
  },
  {
    id: "pwcc-ogi-2026-06-13",
    fileName: "20260613 F07 PWCC v OGIRLS.mov",
    truth: "PWCC / Old Girls / 2026-06-13",
    predJev114: "PWCC / Old Girls / 2026-06-13",
    predJev116: "PWCC / Old Girls / 2026-06-13",
    predGrok420: "PWCC / OGIRLS / 2026-06-13",
    bothNormFlip: "right->right",
    homeConf114: "1.0",
    homeConf116: "1.0",
    awayConf114: "1.0",
    awayConf116: "1.0",
    grokBothNormalized: true,
  },
  {
    id: "ogi-ucb-2026-08-02",
    fileName: "OG vs UCB.mp4",
    truth: "Old Girls / UC Primera B / 2026-08-02",
    predJev114: "Old Girls / UC Primera B / None",
    predJev116: "Old Girls / UC Primera B / None",
    predGrok420: "OG / UCB / None",
    bothNormFlip: "right->right",
    homeConf114: "1.0",
    homeConf116: "1.0",
    awayConf114: "0.99",
    awayConf116: "1.0",
    grokBothNormalized: true,
  },
  {
    id: "ogi-ucb-2026-08-02-copia",
    fileName: "Copia de OG vs UCB.mp4",
    truth: "Old Girls / UC Primera B / 2026-08-02",
    predJev114: "Old Girls / UC Primera B / None",
    predJev116: "Old Girls / UC Primera B / None",
    predGrok420: "OG / UCB / None",
    bothNormFlip: "right->right",
    homeConf114: "0.99",
    homeConf116: "1.0",
    awayConf114: "0.99",
    awayConf116: "1.0",
    grokBothNormalized: true,
  },
  {
    id: "pwcc-cogs-2026-08-22",
    fileName: "20260822 F10 PWCC v COGS",
    truth: "PWCC / COGS / 2026-08-22",
    predJev114: "PWCC / COGS / 2026-08-22",
    predJev116: "PWCC / COGS / 2026-08-22",
    predGrok420: "F10 PWCC / COGS / 2026-08-22",
    bothNormFlip: "right->right",
    homeConf114: "0.98",
    homeConf116: "1.0",
    awayConf114: "0.99",
    awayConf116: "1.0",
    grokBothNormalized: false,
  },
  {
    id: "or-alu-2026-09-05",
    fileName: "F11 CDA VS O. REDS 2026.mp4",
    truth: "Old Reds / Alumni / 2026-09-05",
    predJev114: "Alumni / Old Reds / None",
    predJev116: "Alumni / Old Reds / None",
    predGrok420: "F11 CDA / O. REDS / None",
    bothNormFlip: "wrong->wrong",
    homeConf114: "0.87",
    homeConf116: "1.0",
    awayConf114: "1.0",
    awayConf116: "1.0",
    grokBothNormalized: false,
  },
  {
    id: "ucb-or-2026-09-26",
    fileName: "F12 UC B vs OLD REDS.mp4",
    truth: "UC Primera B / Old Reds / 2026-09-26",
    predJev114: "UC Primera B / Old Reds / None",
    predJev116: "UC Primera B / Old Reds / None",
    predGrok420: "F12 UC B / OLD REDS / None",
    bothNormFlip: "right->right",
    homeConf114: "0.96",
    homeConf116: "1.0",
    awayConf114: "1.0",
    awayConf116: "1.0",
    grokBothNormalized: false,
  },
  {
    id: "cogs-uca-2026-09-26",
    fileName: "Cogs vs Católica A 26.09.26.mp4",
    truth: "COGS / UC Primera A / 2026-09-26",
    predJev114: "COGS / UC Primera A / 2026-09-26",
    predJev116: "COGS / UC Primera A / 2026-09-26",
    predGrok420: "Cogs / Católica A / 2026-09-26",
    bothNormFlip: "right->right",
    homeConf114: "0.98",
    homeConf116: "1.0",
    awayConf114: "0.96",
    awayConf116: "1.0",
    grokBothNormalized: true,
  },
  {
    id: "ucb-mqa-2026-10-01",
    fileName: "MA vs UCB.mov",
    truth: "UC Primera B / Manquehue / 2026-10-01",
    predJev114: "Manquehue / UC Primera B / None",
    predJev116: "Manquehue / UC Primera B / None",
    predGrok420: "MA / UCB / None",
    bothNormFlip: "wrong->wrong",
    homeConf114: "0.98",
    homeConf116: "1.0",
    awayConf114: "0.99",
    awayConf116: "1.0",
    grokBothNormalized: false,
  },
  {
    id: "cogs-ogi-2026-10-03",
    fileName: "F13 Cogs vs Old Girls 03.10.26.mp4",
    truth: "COGS / Old Girls / 2026-10-03",
    predJev114: "COGS / Old Girls / 2026-10-03",
    predJev116: "COGS / Old Girls / 2026-10-03",
    predGrok420: "Cogs / Old Girls / 2026-03-10",
    bothNormFlip: "right->right",
    homeConf114: "0.77",
    homeConf116: "1.0",
    awayConf114: "1.0",
    awayConf116: "1.0",
    grokBothNormalized: true,
  },
  {
    id: "cogs-ogi-2026-10-03-sidecar",
    fileName: "F13 Cogs vs Old Girls Oct 3 2026.mp4",
    truth: "COGS / Old Girls / 2026-10-03",
    predJev114: "COGS / Old Girls / 2026-10-03",
    predJev116: "COGS / Old Girls / 2026-10-03",
    predGrok420: "Cogs / Old Girls / 2026-10-03",
    bothNormFlip: "right->right",
    homeConf114: "0.8",
    homeConf116: "1.0",
    awayConf114: "1.0",
    awayConf116: "1.0",
    grokBothNormalized: true,
  },
];

export const avaGameMetadataHashes = {
  dataset: "776b8a4c2aef5aadd02c3791e4970e7b975ef24c73a04993a105345f5a9beeec",
  scorer: "9acc06da643aa6b4684a70b7ee1ea368d6d68cd7f465498d0dd142e1572b013b",
  grokPrompt: "d76e8d0e5a4998beab074597d32a4a0160a68ed419d747a8fe057535058f97bf",
  jevPrompt: "bcf5e43847e55a7255af8b68c80d2a80f3aceffc27bebf82c587640e62b2f87e",
  pipelineCommit: "1fe2676",
} as const;

export const avaGameMetadataArtifacts: EvalArtifact[] = [
  {
    fileName: "summary-2026-12-25.json",
    href: "/evals/ava-game-metadata/summary-2026-12-25.json",
    labelKey: "evals.detail.artifacts.summaryJson",
  },
  {
    fileName: "summary-2026-12-25.csv",
    href: "/evals/ava-game-metadata/summary-2026-12-25.csv",
    labelKey: "evals.detail.artifacts.summaryCsv",
  },
  {
    fileName: "per-item-jev-raw-2026-12-25.csv",
    href: "/evals/ava-game-metadata/per-item-jev-raw-2026-12-25.csv",
    labelKey: "evals.detail.artifacts.perItemCsv",
  },
];

export function evalSuitePath(slug: string): string {
  return `${EVALS_INDEX_PATH}/${slug}`;
}

export function findEvalSuite(slug: string | undefined): EvalSuiteSummary | undefined {
  if (!slug) {
    return undefined;
  }
  return evalSuites.find((suite) => suite.slug === slug);
}
