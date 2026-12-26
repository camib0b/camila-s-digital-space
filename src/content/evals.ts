import type { TranslationKey } from "@/i18n/types";

export const EVALS_INDEX_PATH = "/evals";
export const AVA_PRODUCT_PATH = "/ava";
export const AVA_GAME_METADATA_SLUG = "ava-game-metadata";
export const PC_DOUBLE_WHISTLE_AUDIO_SLUG = "pc-double-whistle-audio";
export const CLEF_PC_DETECTION_SLUG = "clef-pc-detection";

export type EvalVerdict = "hold" | "conditional";

export type EvalSuiteSummary = {
  slug: string;
  titleKey: TranslationKey;
  dateKey: TranslationKey;
  documentTitleKey: TranslationKey;
  verdict: EvalVerdict;
  verdictKey: TranslationKey;
  metricKeys: readonly [TranslationKey, TranslationKey, TranslationKey, TranslationKey];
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
    documentTitleKey: "evals.detail.document.title",
    verdict: "hold",
    verdictKey: "evals.verdict.hold",
    metricKeys: [
      "evals.suite.sampleSize",
      "evals.suite.teamAccuracy",
      "evals.suite.medianLatency",
      "evals.suite.runCost",
    ],
  },
  {
    slug: PC_DOUBLE_WHISTLE_AUDIO_SLUG,
    titleKey: "evals.suite.pcDoubleWhistle.title",
    dateKey: "evals.suite.pcDoubleWhistle.date",
    documentTitleKey: "evals.whistle.document.title",
    verdict: "conditional",
    verdictKey: "evals.verdict.conditional",
    metricKeys: [
      "evals.suite.pcDoubleWhistle.sampleSize",
      "evals.suite.pcDoubleWhistle.primaryRecall",
      "evals.suite.pcDoubleWhistle.runtime",
      "evals.suite.pcDoubleWhistle.runCost",
    ],
  },
  {
    slug: CLEF_PC_DETECTION_SLUG,
    titleKey: "evals.suite.clefPc.title",
    dateKey: "evals.suite.clefPc.date",
    documentTitleKey: "evals.clef.document.title",
    verdict: "hold",
    verdictKey: "evals.verdict.hold",
    metricKeys: [
      "evals.suite.clefPc.sampleSize",
      "evals.suite.clefPc.flashF1",
      "evals.suite.clefPc.clef2F1",
      "evals.suite.clefPc.runCost",
    ],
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

export type EvalWhistleComparisonRow = {
  id:
    | "single-whistle"
    | "double-30-60-quiet"
    | "double-20-75-quiet"
    | "double-15-90-quiet"
    | "chance"
    | "exploratory-band-045";
  systemKey: TranslationKey;
  predictions: string;
  prf10: string;
  prf15: string;
  prf30: string;
  medianError: string;
  runtime: string;
  cost: string;
  exploratory: boolean;
};

export type EvalWhistlePerPcRow = {
  startSeconds: string;
  clubCode: "PWC" | "COG";
  nearestSingle: string;
  nearestPrimaryPair: string;
  nearestSensitivityPair: string;
  causeKey: TranslationKey;
};

export type EvalWhistleSpectrogram = {
  id: "hit" | "miss";
  src: string;
  width: number;
  height: number;
  titleKey: TranslationKey;
  altKey: TranslationKey;
  captionKey: TranslationKey;
};

export const pcDoubleWhistleComparison: EvalWhistleComparisonRow[] = [
  {
    id: "single-whistle",
    systemKey: "evals.whistle.comparison.single",
    predictions: "446",
    prf10: "0.018 / 1.000 / 0.035",
    prf15: "0.018 / 1.000 / 0.035",
    prf30: "0.018 / 1.000 / 0.035",
    medianError: "0.89 s",
    runtime: "~18 s",
    cost: "$0",
    exploratory: false,
  },
  {
    id: "double-30-60-quiet",
    systemKey: "evals.whistle.comparison.primary",
    predictions: "13",
    prf10: "0.077 / 0.125 / 0.095",
    prf15: "0.077 / 0.125 / 0.095",
    prf30: "0.154 / 0.250 / 0.191",
    medianError: "1.86 s",
    runtime: "~18 s",
    cost: "$0",
    exploratory: false,
  },
  {
    id: "double-20-75-quiet",
    systemKey: "evals.whistle.comparison.sensitivity2075",
    predictions: "39",
    prf10: "0.077 / 0.375 / 0.128",
    prf15: "0.103 / 0.500 / 0.170",
    prf30: "0.128 / 0.625 / 0.213",
    medianError: "2.29 s",
    runtime: "~18 s",
    cost: "$0",
    exploratory: false,
  },
  {
    id: "double-15-90-quiet",
    systemKey: "evals.whistle.comparison.sensitivity1590",
    predictions: "53",
    prf10: "0.076 / 0.500 / 0.131",
    prf15: "0.094 / 0.625 / 0.164",
    prf30: "0.113 / 0.750 / 0.197",
    medianError: "2.73 s",
    runtime: "~18 s",
    cost: "$0",
    exploratory: false,
  },
  {
    id: "chance",
    systemKey: "evals.whistle.comparison.chance",
    predictions: "—",
    prf10: "0.032",
    prf15: "0.048",
    prf30: "0.090",
    medianError: "—",
    runtime: "—",
    cost: "—",
    exploratory: false,
  },
  {
    id: "exploratory-band-045",
    systemKey: "evals.whistle.comparison.exploratory",
    predictions: "24",
    prf10: "0.1667 / 0.500 / 0.250",
    prf15: "0.2083 / 0.625 / 0.3125",
    prf30: "0.250 / 0.750 / 0.375",
    medianError: "1.816 s",
    runtime: "~18 s",
    cost: "$0",
    exploratory: true,
  },
];

export const pcDoubleWhistlePerPc: EvalWhistlePerPcRow[] = [
  {
    startSeconds: "730.413",
    clubCode: "PWC",
    nearestSingle: "730.18 (−0.23 s)",
    nearestPrimaryPair: "998.84 (miss)",
    nearestSensitivityPair: "548.57 (miss)",
    causeKey: "evals.whistle.pc.cause.730",
  },
  {
    startSeconds: "1745.944",
    clubCode: "PWC",
    nearestSingle: "1744.54 (−1.40 s)",
    nearestPrimaryPair: "1975.96 (miss)",
    nearestSensitivityPair: "1825.71 (miss)",
    causeKey: "evals.whistle.pc.cause.1745",
  },
  {
    startSeconds: "1828.443",
    clubCode: "PWC",
    nearestSingle: "1828.05 (−0.39 s)",
    nearestPrimaryPair: "1975.96 (miss)",
    nearestSensitivityPair: "1825.71 (−2.73 s, hit)",
    causeKey: "evals.whistle.pc.cause.1828",
  },
  {
    startSeconds: "2884.017",
    clubCode: "PWC",
    nearestSingle: "2883.25 (−0.77 s)",
    nearestPrimaryPair: "2808.83 (miss)",
    nearestSensitivityPair: "2910.31 (miss)",
    causeKey: "evals.whistle.pc.cause.2884",
  },
  {
    startSeconds: "2912.151",
    clubCode: "PWC",
    nearestSingle: "2910.31 (−1.84 s)",
    nearestPrimaryPair: "2808.83 (miss)",
    nearestSensitivityPair: "2910.31 (−1.84 s, hit)",
    causeKey: "evals.whistle.pc.cause.2912",
  },
  {
    startSeconds: "3292.245",
    clubCode: "COG",
    nearestSingle: "3293.67 (+1.43 s)",
    nearestPrimaryPair: "3275.11 (−17.1 s, miss at ±15)",
    nearestSensitivityPair: "3275.11 (−17.1 s, miss at ±15)",
    causeKey: "evals.whistle.pc.cause.3292",
  },
  {
    startSeconds: "3506.602",
    clubCode: "PWC",
    nearestSingle: "3506.17 (−0.43 s)",
    nearestPrimaryPair: "3275.11 (miss)",
    nearestSensitivityPair: "3495.95 (−10.65 s, hit)",
    causeKey: "evals.whistle.pc.cause.3506",
  },
  {
    startSeconds: "4812.056",
    clubCode: "PWC",
    nearestSingle: "4813.06 (+1.00 s)",
    nearestPrimaryPair: "4810.20 (−1.86 s, hit)",
    nearestSensitivityPair: "4810.20 (−1.86 s, hit)",
    causeKey: "evals.whistle.pc.cause.4812",
  },
];

export const pcDoubleWhistleSpectrograms: EvalWhistleSpectrogram[] = [
  {
    id: "hit",
    src: "/evals/pc-double-whistle-audio/F10_pc08_4812s.png",
    width: 1280,
    height: 480,
    titleKey: "evals.whistle.spectrogram.hit.title",
    altKey: "evals.whistle.spectrogram.hit.alt",
    captionKey: "evals.whistle.spectrogram.hit.caption",
  },
  {
    id: "miss",
    src: "/evals/pc-double-whistle-audio/F10_pc01_730s.png",
    width: 1280,
    height: 480,
    titleKey: "evals.whistle.spectrogram.miss.title",
    altKey: "evals.whistle.spectrogram.miss.alt",
    captionKey: "evals.whistle.spectrogram.miss.caption",
  },
];

export const pcDoubleWhistleHashes = {
  hypothesis: "b1a9f1696991364f45310aa30609ea7f5d2fef7fe3f9e52b967621924187fc72",
  groundTruth: "931a1d72dd515c034c1bc6711cdb3170ae69a3195382bd1737074e6faaebfdaa",
  detector: "77032ea8c65e75a983139bcff9ebb74bea2d980fb29c1cd271ed4390401a1203",
  scorer: "e852486fc9236f797bfbd0fe57fed57b4ec7cad5e277694da8bd5a0c04060def",
  analysisWav: "f3ae751122e01814ce0f49e9fe044c60fe9e9561a1c07112c2114ec49d5130a5",
  sourceVideo: "29d40cd38c5ebe9e06bf5f7a0de7a52c5773e8a7306ce2e960e27925f483bd07",
} as const;

export const pcDoubleWhistleArtifacts: EvalArtifact[] = [
  {
    fileName: "summary-2026-12-25.json",
    href: "/evals/pc-double-whistle-audio/summary-2026-12-25.json",
    labelKey: "evals.detail.artifacts.summaryJson",
  },
  {
    fileName: "summary-2026-12-25.csv",
    href: "/evals/pc-double-whistle-audio/summary-2026-12-25.csv",
    labelKey: "evals.detail.artifacts.summaryCsv",
  },
  {
    fileName: "per-pc-matches-2026-12-25.csv",
    href: "/evals/pc-double-whistle-audio/per-pc-matches-2026-12-25.csv",
    labelKey: "evals.whistle.artifacts.perPcCsv",
  },
  {
    fileName: "audio-inventory-2026-12-25.json",
    href: "/evals/pc-double-whistle-audio/audio-inventory-2026-12-25.json",
    labelKey: "evals.whistle.artifacts.inventoryJson",
  },
];

export type EvalWhistleV2ComparisonRow = {
  id: "v1-primary" | "v2-locked" | "v2-two-tier";
  systemKey: TranslationKey;
  settingsKey: TranslationKey;
  predictions: string;
  precision: string;
  recall: string;
  f1: string;
  medianError: string;
  runtime: string;
  cost: string;
  exploratory: boolean;
};

export type EvalWhistleV2PerPcRow = {
  pcIndex: string;
  startSeconds: string;
  clubCode: "PWC" | "COG";
  v1Result: "hit" | "miss";
  v2Result: "hit" | "miss";
  v2W1: string;
  v2W2: string;
  w2Error: string;
  gap: string;
  pcfStart: string;
  w1MinusPcf: string;
  noteKey: TranslationKey;
};

export type EvalWhistleV2Spectrogram = {
  id: "pc01-recovery" | "pc08-buzzer";
  src: string;
  width: number;
  height: number;
  titleKey: TranslationKey;
  altKey: TranslationKey;
  captionKey: TranslationKey;
};

export const pcDoubleWhistleV2Comparison: EvalWhistleV2ComparisonRow[] = [
  {
    id: "v1-primary",
    systemKey: "evals.whistle.v2.comparison.v1",
    settingsKey: "evals.whistle.v2.comparison.v1.settings",
    predictions: "13",
    precision: "0.077",
    recall: "0.125 (1/8)",
    f1: "0.095",
    medianError: "1.86 s",
    runtime: "~18 s",
    cost: "$0",
    exploratory: false,
  },
  {
    id: "v2-locked",
    systemKey: "evals.whistle.v2.comparison.locked",
    settingsKey: "evals.whistle.v2.comparison.locked.settings",
    predictions: "37",
    precision: "0.216 (21.6%)",
    recall: "1.000 (8/8)",
    f1: "0.356",
    medianError: "0.89 s",
    runtime: "~34 s",
    cost: "$0",
    exploratory: true,
  },
  {
    id: "v2-two-tier",
    systemKey: "evals.whistle.v2.comparison.twoTier",
    settingsKey: "evals.whistle.v2.comparison.twoTier.settings",
    predictions: "36",
    precision: "0.222 (22.2%)",
    recall: "1.000 (8/8)",
    f1: "0.364",
    medianError: "0.89 s",
    runtime: "~34 s",
    cost: "$0",
    exploratory: true,
  },
];

export const pcDoubleWhistleV2PerPc: EvalWhistleV2PerPcRow[] = [
  {
    pcIndex: "#1",
    startSeconds: "730.413",
    clubCode: "PWC",
    v1Result: "miss",
    v2Result: "hit",
    v2W1: "673.40",
    v2W2: "729.16",
    w2Error: "−1.253",
    gap: "55.76",
    pcfStart: "—",
    w1MinusPcf: "—",
    noteKey: "evals.whistle.v2.pc.note.1",
  },
  {
    pcIndex: "#2",
    startSeconds: "1745.944",
    clubCode: "PWC",
    v1Result: "miss",
    v2Result: "hit",
    v2W1: "1692.02",
    v2W2: "1744.54",
    w2Error: "−1.404",
    gap: "52.52",
    pcfStart: "1685.036",
    w1MinusPcf: "+6.984",
    noteKey: "evals.whistle.v2.pc.note.2",
  },
  {
    pcIndex: "#3",
    startSeconds: "1828.443",
    clubCode: "PWC",
    v1Result: "miss",
    v2Result: "hit",
    v2W1: "1802.41",
    v2W2: "1828.05",
    w2Error: "−0.393",
    gap: "25.64",
    pcfStart: "1763.070",
    w1MinusPcf: "+39.340",
    noteKey: "evals.whistle.v2.pc.note.3",
  },
  {
    pcIndex: "#4",
    startSeconds: "2884.017",
    clubCode: "PWC",
    v1Result: "miss",
    v2Result: "hit",
    v2W1: "2829.70",
    v2W2: "2883.25",
    w2Error: "−0.767",
    gap: "53.55",
    pcfStart: "2814.595",
    w1MinusPcf: "+15.105",
    noteKey: "evals.whistle.v2.pc.note.4",
  },
  {
    pcIndex: "#5",
    startSeconds: "2912.151",
    clubCode: "PWC",
    v1Result: "miss",
    v2Result: "hit",
    v2W1: "2890.23",
    v2W2: "2910.31",
    w2Error: "−1.841",
    gap: "20.08",
    pcfStart: "—",
    w1MinusPcf: "—",
    noteKey: "evals.whistle.v2.pc.note.5",
  },
  {
    pcIndex: "#6",
    startSeconds: "3292.245",
    clubCode: "COG",
    v1Result: "miss",
    v2Result: "hit",
    v2W1: "3236.80",
    v2W2: "3292.96",
    w2Error: "+0.715",
    gap: "56.16",
    pcfStart: "3235.706",
    w1MinusPcf: "+1.094",
    noteKey: "evals.whistle.v2.pc.note.6",
  },
  {
    pcIndex: "#7",
    startSeconds: "3506.602",
    clubCode: "PWC",
    v1Result: "miss",
    v2Result: "hit",
    v2W1: "3475.31",
    v2W2: "3506.18",
    w2Error: "−0.422",
    gap: "30.87",
    pcfStart: "3448.079",
    w1MinusPcf: "+27.231",
    noteKey: "evals.whistle.v2.pc.note.7",
  },
  {
    pcIndex: "#8",
    startSeconds: "4812.056",
    clubCode: "PWC",
    v1Result: "hit",
    v2Result: "hit",
    v2W1: "4757.70",
    v2W2: "4813.06",
    w2Error: "+1.004",
    gap: "55.36",
    pcfStart: "4754.162",
    w1MinusPcf: "+3.538",
    noteKey: "evals.whistle.v2.pc.note.8",
  },
];

export const pcDoubleWhistleV2Spectrograms: EvalWhistleV2Spectrogram[] = [
  {
    id: "pc01-recovery",
    src: "/evals/pc-double-whistle-audio/F10_pc01_730s_v2.png",
    width: 1280,
    height: 560,
    titleKey: "evals.whistle.v2.spectrogram.pc01.title",
    altKey: "evals.whistle.v2.spectrogram.pc01.alt",
    captionKey: "evals.whistle.v2.spectrogram.pc01.caption",
  },
  {
    id: "pc08-buzzer",
    src: "/evals/pc-double-whistle-audio/F10_pc08_4812s_v2.png",
    width: 1280,
    height: 560,
    titleKey: "evals.whistle.v2.spectrogram.pc08.title",
    altKey: "evals.whistle.v2.spectrogram.pc08.alt",
    captionKey: "evals.whistle.v2.spectrogram.pc08.caption",
  },
];

export const pcDoubleWhistleV2Artifacts: EvalArtifact[] = [
  {
    fileName: "v2-ablation-summary-2026-12-26.csv",
    href: "/evals/pc-double-whistle-audio/v2-ablation-summary-2026-12-26.csv",
    labelKey: "evals.whistle.v2.artifacts.ablationCsv",
  },
  {
    fileName: "v2-per-pc-2026-12-26.csv",
    href: "/evals/pc-double-whistle-audio/v2-per-pc-2026-12-26.csv",
    labelKey: "evals.whistle.v2.artifacts.perPcCsv",
  },
  {
    fileName: "v2-locked-candidate-config-2026-12-26.json",
    href: "/evals/pc-double-whistle-audio/v2-locked-candidate-config-2026-12-26.json",
    labelKey: "evals.whistle.v2.artifacts.configJson",
  },
];

export type EvalClefComparisonRow = {
  id: "clef-flash-f4" | "clef-2-f4" | "clef-2-f16" | "gemini-decision-2";
  configKey: TranslationKey;
  precision: string;
  recall: string;
  f1: string;
  counts: string;
  costPerMatch: string;
  medianLatency: string;
  windowAuc: string;
  errors: string;
  ran: boolean;
};

export type EvalClefPerMatchRow = {
  match: "F3" | "F4" | "F10" | "F12" | "F13";
  groundTruth: string;
  flashCandidates: string;
  flashCounts: string;
  flashPrecisionRecall: string;
  clef2Candidates: string;
  clef2Counts: string;
  clef2PrecisionRecall: string;
};

export type EvalClefSensitivityRow = {
  cut: string;
  flashPrecisionRecallF1: string;
  clef2PrecisionRecallF1: string;
  isDefault: boolean;
};

export type EvalClefKeyframe = {
  id: "s1-f3" | "s2-f4" | "s4-f10" | "s6-f13" | "s7-f4";
  src: string;
  width: number;
  height: number;
  titleKey: TranslationKey;
  altKey: TranslationKey;
  captionKey: TranslationKey;
  lookalikeFalsePositive: boolean;
};

export const clefPcComparison: EvalClefComparisonRow[] = [
  {
    id: "clef-flash-f4",
    configKey: "evals.clef.comparison.flash",
    precision: "0.346",
    recall: "0.730",
    f1: "0.470",
    counts: "27 / 51 / 10",
    costPerMatch: "$0.110",
    medianLatency: "0.538 s (0.303–4.295 s)",
    windowAuc: "0.816",
    errors: "0",
    ran: true,
  },
  {
    id: "clef-2-f4",
    configKey: "evals.clef.comparison.clef2",
    precision: "0.786",
    recall: "0.297",
    f1: "0.431",
    counts: "11 / 3 / 26",
    costPerMatch: "$0.693",
    medianLatency: "0.485 s (0.324–1.723 s)",
    windowAuc: "0.886",
    errors: "0",
    ran: true,
  },
  {
    id: "clef-2-f16",
    configKey: "evals.clef.comparison.clef2Dense",
    precision: "—",
    recall: "—",
    f1: "—",
    counts: "—",
    costPerMatch: "—",
    medianLatency: "—",
    windowAuc: "—",
    errors: "not run",
    ran: false,
  },
  {
    id: "gemini-decision-2",
    configKey: "evals.clef.comparison.gemini",
    precision: "—",
    recall: "—",
    f1: "—",
    counts: "—",
    costPerMatch: "—",
    medianLatency: "—",
    windowAuc: "—",
    errors: "not reachable",
    ran: false,
  },
];

export const clefPcPerMatch: EvalClefPerMatchRow[] = [
  {
    match: "F3",
    groundTruth: "12",
    flashCandidates: "16",
    flashCounts: "7 / 9 / 5",
    flashPrecisionRecall: "0.438 / 0.583",
    clef2Candidates: "3",
    clef2Counts: "3 / 0 / 9",
    clef2PrecisionRecall: "1.000 / 0.250",
  },
  {
    match: "F4",
    groundTruth: "5",
    flashCandidates: "15",
    flashCounts: "4 / 11 / 1",
    flashPrecisionRecall: "0.267 / 0.800",
    clef2Candidates: "1",
    clef2Counts: "0 / 1 / 5",
    clef2PrecisionRecall: "0.000 / 0.000",
  },
  {
    match: "F10",
    groundTruth: "8",
    flashCandidates: "22",
    flashCounts: "7 / 15 / 1",
    flashPrecisionRecall: "0.318 / 0.875",
    clef2Candidates: "7",
    clef2Counts: "5 / 2 / 3",
    clef2PrecisionRecall: "0.714 / 0.625",
  },
  {
    match: "F12",
    groundTruth: "8",
    flashCandidates: "13",
    flashCounts: "5 / 8 / 3",
    flashPrecisionRecall: "0.385 / 0.625",
    clef2Candidates: "3",
    clef2Counts: "3 / 0 / 5",
    clef2PrecisionRecall: "1.000 / 0.375",
  },
  {
    match: "F13",
    groundTruth: "4",
    flashCandidates: "12",
    flashCounts: "4 / 8 / 0",
    flashPrecisionRecall: "0.333 / 1.000",
    clef2Candidates: "0",
    clef2Counts: "0 / 0 / 4",
    clef2PrecisionRecall: "— / 0.000",
  },
];

export const clefPcSensitivity: EvalClefSensitivityRow[] = [
  {
    cut: "0.40",
    flashPrecisionRecallF1: "0.559 / 0.514 / 0.535",
    clef2PrecisionRecallF1: "0.456 / 0.703 / 0.553",
    isDefault: false,
  },
  {
    cut: "0.45",
    flashPrecisionRecallF1: "0.298 / 0.676 / 0.413",
    clef2PrecisionRecallF1: "0.556 / 0.676 / 0.610",
    isDefault: false,
  },
  {
    cut: "0.50",
    flashPrecisionRecallF1: "0.190 / 0.730 / 0.302",
    clef2PrecisionRecallF1: "0.643 / 0.486 / 0.554",
    isDefault: false,
  },
  {
    cut: "0.60",
    flashPrecisionRecallF1: "0.346 / 0.730 / 0.470",
    clef2PrecisionRecallF1: "0.786 / 0.297 / 0.431",
    isDefault: true,
  },
  {
    cut: "0.65",
    flashPrecisionRecallF1: "0.473 / 0.703 / 0.565",
    clef2PrecisionRecallF1: "1.000 / 0.189 / 0.318",
    isDefault: false,
  },
  {
    cut: "0.75",
    flashPrecisionRecallF1: "0.686 / 0.649 / 0.667",
    clef2PrecisionRecallF1: "— / 0.000 / —",
    isDefault: false,
  },
];

export const clefPcKeyframes: EvalClefKeyframe[] = [
  {
    id: "s1-f3",
    src: "/evals/clef-pc-detection/S1_F3_t757.jpg",
    width: 1024,
    height: 576,
    titleKey: "evals.clef.keyframe.s1.title",
    altKey: "evals.clef.keyframe.s1.alt",
    captionKey: "evals.clef.keyframe.s1.caption",
    lookalikeFalsePositive: false,
  },
  {
    id: "s2-f4",
    src: "/evals/clef-pc-detection/S2_F4_t769.jpg",
    width: 1024,
    height: 576,
    titleKey: "evals.clef.keyframe.s2.title",
    altKey: "evals.clef.keyframe.s2.alt",
    captionKey: "evals.clef.keyframe.s2.caption",
    lookalikeFalsePositive: false,
  },
  {
    id: "s4-f10",
    src: "/evals/clef-pc-detection/S4_F10_t2885.jpg",
    width: 1024,
    height: 576,
    titleKey: "evals.clef.keyframe.s4.title",
    altKey: "evals.clef.keyframe.s4.alt",
    captionKey: "evals.clef.keyframe.s4.caption",
    lookalikeFalsePositive: false,
  },
  {
    id: "s6-f13",
    src: "/evals/clef-pc-detection/S6_F13_t551.jpg",
    width: 1024,
    height: 576,
    titleKey: "evals.clef.keyframe.s6.title",
    altKey: "evals.clef.keyframe.s6.alt",
    captionKey: "evals.clef.keyframe.s6.caption",
    lookalikeFalsePositive: false,
  },
  {
    id: "s7-f4",
    src: "/evals/clef-pc-detection/S7_F4_t3657.jpg",
    width: 1024,
    height: 576,
    titleKey: "evals.clef.keyframe.s7.title",
    altKey: "evals.clef.keyframe.s7.alt",
    captionKey: "evals.clef.keyframe.s7.caption",
    lookalikeFalsePositive: true,
  },
];

export const clefPcHashes = {
  hypothesis: "2174ae584d5f5059aaadb5ff65973dcfb0be84869bd9e56b182f779cd0286c6b",
  prompt: "1ce6d34cf2b80e8864bc27a5687558e6859e301c3f70423223aa999855a4ee9a",
  pipeline: "3b1dcc60c6b7a595ba0b02f27ba22dbb5aa61a5b9892d58787e74007e21a40d1",
} as const;

export const clefPcArtifacts: EvalArtifact[] = [
  {
    fileName: "summary-2026-12-25.json",
    href: "/evals/clef-pc-detection/summary-2026-12-25.json",
    labelKey: "evals.detail.artifacts.summaryJson",
  },
  {
    fileName: "summary-2026-12-25.csv",
    href: "/evals/clef-pc-detection/summary-2026-12-25.csv",
    labelKey: "evals.detail.artifacts.summaryCsv",
  },
  {
    fileName: "per-match-metrics-2026-12-25.csv",
    href: "/evals/clef-pc-detection/per-match-metrics-2026-12-25.csv",
    labelKey: "evals.clef.artifacts.perMatchCsv",
  },
  {
    fileName: "per-pc-breakdown-2026-12-25.csv",
    href: "/evals/clef-pc-detection/per-pc-breakdown-2026-12-25.csv",
    labelKey: "evals.clef.artifacts.perPcCsv",
  },
  {
    fileName: "detections-breakdown-2026-12-25.csv",
    href: "/evals/clef-pc-detection/detections-breakdown-2026-12-25.csv",
    labelKey: "evals.clef.artifacts.detectionsCsv",
  },
  {
    fileName: "threshold-sensitivity-exploratory-2026-12-25.csv",
    href: "/evals/clef-pc-detection/threshold-sensitivity-exploratory-2026-12-25.csv",
    labelKey: "evals.clef.artifacts.sensitivityCsv",
  },
  {
    fileName: "window-ranking-2026-12-25.csv",
    href: "/evals/clef-pc-detection/window-ranking-2026-12-25.csv",
    labelKey: "evals.clef.artifacts.windowRankingCsv",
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
