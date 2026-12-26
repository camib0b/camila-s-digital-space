import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  AVA_GAME_METADATA_SLUG,
  CLEF_PC_DETECTION_SLUG,
  PC_DOUBLE_WHISTLE_AUDIO_SLUG,
  avaGameMetadataArtifacts,
  avaGameMetadataComparison,
  avaGameMetadataHashes,
  avaGameMetadataPerItem,
  avaGameMetadataSensitivity,
  clefPcArtifacts,
  clefPcComparison,
  clefPcHashes,
  clefPcKeyframes,
  clefPcPerMatch,
  clefPcSensitivity,
  evalSuitePath,
  evalSuites,
  findEvalSuite,
  pcDoubleWhistleArtifacts,
  pcDoubleWhistleComparison,
  pcDoubleWhistleHashes,
  pcDoubleWhistlePerPc,
  pcDoubleWhistleSpectrograms,
  pcDoubleWhistleV2Artifacts,
  pcDoubleWhistleV2Comparison,
  pcDoubleWhistleV2PerPc,
  pcDoubleWhistleV2Spectrograms,
} from "@/content/evals";
import { AVA_EVALS_HREF, personalProjects } from "@/content/personalProjects";
import en from "@/i18n/en";
import es from "@/i18n/es";

const publicRoot = join(process.cwd(), "public/evals/ava-game-metadata");
const whistlePublicRoot = join(process.cwd(), "public/evals/pc-double-whistle-audio");
const clefPublicRoot = join(process.cwd(), "public/evals/clef-pc-detection");
const sanitizationNeedles = [/\/workspace\//, /\/Users\//, /Downloads\//, /~\//];

const bannedPhrases = [
  "multimodal",
  "computer vision",
  "long-video",
  "long video",
  "research",
  "eval suites",
  "evaluaciones",
  "coming soon",
  "passionate",
  "leveraged",
];

function evalCopy(source: Record<string, string>): string {
  return Object.entries(source)
    .filter(([key]) => key.startsWith("evals.") || key === "footer.evals" || key === "personalProjects.videoAnalysis.evals")
    .map(([, value]) => value)
    .join("\n");
}

describe("evals content", () => {
  it("lists the live suites and keeps future suites appendable", () => {
    expect(evalSuites).toHaveLength(3);
    expect(evalSuites.map((suite) => suite.slug)).toEqual([
      AVA_GAME_METADATA_SLUG,
      PC_DOUBLE_WHISTLE_AUDIO_SLUG,
      CLEF_PC_DETECTION_SLUG,
    ]);
    expect(evalSuitePath(AVA_GAME_METADATA_SLUG)).toBe("/evals/ava-game-metadata");
    expect(evalSuitePath(PC_DOUBLE_WHISTLE_AUDIO_SLUG)).toBe("/evals/pc-double-whistle-audio");
    expect(evalSuitePath(CLEF_PC_DETECTION_SLUG)).toBe("/evals/clef-pc-detection");
    expect(findEvalSuite("ava-game-metadata")?.metricKeys).toContain("evals.suite.teamAccuracy");
    expect(findEvalSuite("pc-double-whistle-audio")?.verdict).toBe("conditional");
    expect(findEvalSuite("clef-pc-detection")?.verdict).toBe("hold");
    expect(findEvalSuite("missing")).toBeUndefined();
  });

  it("keeps the verified comparison, sensitivity, and 16 jev-raw items", () => {
    expect(avaGameMetadataComparison.map((column) => column.homeAwayNormalized)).toEqual([
      "14/16",
      "14/16",
      "10/16",
    ]);
    expect(avaGameMetadataComparison.map((column) => column.homeAwayExact)).toEqual(["14/16", "14/16", "3/16"]);
    expect(avaGameMetadataComparison.map((column) => column.datePlusMinusOneDay)).toEqual(["8/16", "9/16", "6/16"]);
    expect(avaGameMetadataComparison.map((column) => column.medianLatency)).toEqual([
      "114.5 ms",
      "113.0 ms",
      "664.0 ms",
    ]);
    expect(avaGameMetadataSensitivity.map((row) => `${row.variant}:${row.baselineNormalized}->${row.candidateNormalized}`)).toEqual([
      "jev-raw:14/16->14/16",
      "jev-raw-reversed:14/16->14/16",
      "jev-preprocessed:14/16->14/16",
      "jev-raw-noaliases:3/16->8/16",
    ]);
    expect(avaGameMetadataPerItem).toHaveLength(16);
    expect(avaGameMetadataPerItem.map((item) => item.fileName)).toContain("F3 COGS vs PWCC 24.04.26.mov");
    expect(avaGameMetadataPerItem.find((item) => item.id === "cogs-pwcc-2026-04-25")?.predJev116).toBe(
      "COGS / PWCC / 2024-04-26",
    );
    expect(avaGameMetadataHashes.dataset).toBe(
      "776b8a4c2aef5aadd02c3791e4970e7b975ef24c73a04993a105345f5a9beeec",
    );
    expect(avaGameMetadataHashes.pipelineCommit).toBe("1fe2676");
  });

  it("uses the required English and Spanish labels", () => {
    expect(en["evals.eyebrow"]).toBe("Evals");
    expect(es["evals.eyebrow"]).toBe("Evals");
    expect(en["evals.title"]).toBe("Model evals");
    expect(es["evals.title"]).toBe("Evals de modelos");
    expect(en["footer.evals"]).toBe("Evals");
    expect(es["footer.evals"]).toBe("Evals");
    expect(en["personalProjects.videoAnalysis.evals"]).toBe("Model evals");
    expect(es["personalProjects.videoAnalysis.evals"]).toBe("Evals de modelos");
    expect(en["evals.verdict.hold"]).toBe("Hold");
    expect(es["evals.verdict.hold"]).toBe("En pausa");
    expect(en["evals.verdict.conditional"]).toBe("Do not use standalone");
    expect(es["evals.verdict.conditional"]).toBe("No usar solo");
    expect(en["evals.whistle.verdict.badge"]).toBe(
      "Do not use standalone (conditional secondary signal only)",
    );
    expect(es["evals.whistle.verdict.badge"]).toBe("No usar solo (solo señal secundaria condicional)");
    expect(en["evals.whistle.verdict"]).toContain("Only 1 of 5 hand-tagged matches");
    expect(es["evals.whistle.verdict"]).toContain("Solo 1 de 5 partidos etiquetados a mano");
    expect(en["evals.whistle.method.hash.hypothesis"]).toBe("Hypothesis SHA-256");
    expect(en["evals.whistle.failure.pcf.body"]).toContain("PC-causing foul");
    expect(en["evals.whistle.failure.pcf.body"]).toContain("4754.2 s");
    expect(en["evals.whistle.failure.pcf.body"]).toContain("SPC");
    expect(en["evals.whistle.failure.pcf.body"]).toContain("unconfirmed");
    expect(es["evals.whistle.failure.pcf.body"]).toContain("falta que causa el PC");
    expect(es["evals.whistle.method.pcfNote"]).toContain("SPC sigue sin confirmar");
    expect(en["evals.whistle.spectrogram.title"]).toBe("Contrasting frequency graphs");
    expect(es["evals.whistle.spectrogram.title"]).toBe("Gráficos de frecuencia contrastantes");
    expect(en["evals.clef.verdict.badge"]).toBe("Hold — not ship-ready at default p2 thresholds");
    expect(es["evals.clef.verdict.badge"]).toBe(
      "En espera — no listo para producción con los umbrales p2 por defecto",
    );
    expect(en["evals.clef.verdict"]).toContain("Neither clef-flash");
    expect(es["evals.clef.verdict"]).toContain("Ni clef-flash");
    expect(en["evals.clef.failure.flashFp.body"]).toContain("PC-causing foul");
    expect(en["evals.clef.failure.flashFp.body"]).toContain("SPC remains unconfirmed");
    expect(es["evals.clef.failure.flashFp.body"]).toContain("falta que causa el PC");
    expect(en["evals.clef.keyframe.intro"]).toContain("blue turf");
    expect(es["evals.clef.keyframe.intro"]).toContain("césped azul");
    expect(en["evals.model.typesafeJev116"]).toBe("TypeSafe AI (jev-1.16.0)");
    expect(en["evals.detail.verdict"]).toContain("Hold on upgrading AVA's metadata parser");
    expect(es["evals.detail.verdict"]).toContain("Postergar la actualización del parser de metadatos de AVA");
    expect(en["evals.subtitle"]).toBe(
      "How I test models before shipping AI into AVA: regression gates, calibration, and cost/latency trade-offs.",
    );
    expect(es["evals.subtitle"]).toBe(
      "Cómo evalúo modelos antes de llevar IA a AVA: regresiones, calibración y costo/latencia.",
    );
  });

  it("does not use banned marketing language", () => {
    const english = evalCopy(en).toLowerCase();
    const spanish = evalCopy(es).toLowerCase();
    for (const phrase of bannedPhrases) {
      expect(english).not.toContain(phrase);
      expect(spanish).not.toContain(phrase);
    }
  });

  it("links the AVA home entry to /evals without adding a new home section", () => {
    const ava = personalProjects.find((project) => project.id === "video-analysis");
    expect(ava && "secondaryLink" in ava ? ava.secondaryLink?.href : undefined).toBe(AVA_EVALS_HREF);
    expect(personalProjects.some((project) => project.id === "evals")).toBe(false);
  });

  it("publishes sanitized downloadable artifacts", () => {
    expect(avaGameMetadataArtifacts.map((artifact) => artifact.fileName)).toEqual([
      "summary-2026-12-25.json",
      "summary-2026-12-25.csv",
      "per-item-jev-raw-2026-12-25.csv",
    ]);

    for (const artifact of avaGameMetadataArtifacts) {
      const contents = readFileSync(join(publicRoot, artifact.fileName), "utf8");
      expect(contents).not.toMatch(/\/workspace\//);
      expect(contents).not.toMatch(/XAI_API_KEY|AVA_XAI_CHAT_MODEL|XAI_CHAT_MODEL/);
      expect(contents).not.toMatch(
        /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i,
      );
    }

    const summaryCsv = readFileSync(join(publicRoot, "summary-2026-12-25.csv"), "utf8");
    expect(summaryCsv).toContain("114.5");
    expect(summaryCsv).toContain("0.0007171");
    expect(summaryCsv).toContain("grok-4.7,new run 25 Dec 2026 — NOT RUN");

    const perItemCsv = readFileSync(join(publicRoot, "per-item-jev-raw-2026-12-25.csv"), "utf8");
    expect(perItemCsv.trim().split("\n")).toHaveLength(17);
    expect(perItemCsv).toContain("Old Reds");
    expect(perItemCsv).toContain("CDA");
  });

  it("keeps the verified PC double-whistle metrics and pre-registration hash", () => {
    expect(pcDoubleWhistleComparison.map((row) => row.predictions)).toEqual([
      "446",
      "13",
      "39",
      "53",
      "—",
      "24",
    ]);
    expect(pcDoubleWhistleComparison.find((row) => row.id === "single-whistle")?.prf15).toBe(
      "0.018 / 1.000 / 0.035",
    );
    expect(pcDoubleWhistleComparison.find((row) => row.id === "double-30-60-quiet")?.prf15).toBe(
      "0.077 / 0.125 / 0.095",
    );
    expect(pcDoubleWhistleComparison.find((row) => row.id === "double-20-75-quiet")?.medianError).toBe(
      "2.29 s",
    );
    expect(pcDoubleWhistleComparison.find((row) => row.id === "chance")?.prf15).toBe("0.048");
    expect(pcDoubleWhistleComparison.find((row) => row.id === "exploratory-band-045")?.exploratory).toBe(
      true,
    );
    expect(pcDoubleWhistlePerPc).toHaveLength(8);
    expect(pcDoubleWhistlePerPc.map((row) => row.clubCode)).toEqual([
      "PWC",
      "PWC",
      "PWC",
      "PWC",
      "PWC",
      "COG",
      "PWC",
      "PWC",
    ]);
    expect(pcDoubleWhistleHashes.hypothesis).toBe(
      "b1a9f1696991364f45310aa30609ea7f5d2fef7fe3f9e52b967621924187fc72",
    );
    expect(pcDoubleWhistleSpectrograms.map((item) => item.src)).toEqual([
      "/evals/pc-double-whistle-audio/F10_pc08_4812s.png",
      "/evals/pc-double-whistle-audio/F10_pc01_730s.png",
    ]);
    expect(pcDoubleWhistleSpectrograms.map((item) => item.titleKey)).toEqual([
      "evals.whistle.spectrogram.hit.title",
      "evals.whistle.spectrogram.miss.title",
    ]);
    expect(pcDoubleWhistleSpectrograms.every((item) => item.width === 1280 && item.height === 480)).toBe(
      true,
    );
  });

  it("publishes sanitized PC double-whistle artifacts", () => {
    expect(pcDoubleWhistleArtifacts.map((artifact) => artifact.fileName)).toEqual([
      "summary-2026-12-25.json",
      "summary-2026-12-25.csv",
      "per-pc-matches-2026-12-25.csv",
      "audio-inventory-2026-12-25.json",
    ]);

    for (const artifact of pcDoubleWhistleArtifacts) {
      const contents = readFileSync(join(whistlePublicRoot, artifact.fileName), "utf8");
      for (const needle of sanitizationNeedles) {
        expect(contents).not.toMatch(needle);
      }
    }

    const summaryJson = readFileSync(join(whistlePublicRoot, "summary-2026-12-25.json"), "utf8");
    expect(summaryJson).toContain("b1a9f1696991364f45310aa30609ea7f5d2fef7fe3f9e52b967621924187fc72");
    expect(summaryJson).toContain("\"n_pred\": 13");
    expect(summaryJson).toContain("PWCC");
    expect(summaryJson).toContain("COGS");

    const inventoryJson = readFileSync(join(whistlePublicRoot, "audio-inventory-2026-12-25.json"), "utf8");
    expect(inventoryJson).toContain("F10");
    expect(inventoryJson).toContain("F3");
    expect(inventoryJson).toContain("video-only");

    const perPcCsv = readFileSync(join(whistlePublicRoot, "per-pc-matches-2026-12-25.csv"), "utf8");
    expect(perPcCsv.trim().split("\n")).toHaveLength(9);
    expect(perPcCsv).toContain("4812.056");
    expect(perPcCsv).toContain("COG");
  });

  it("keeps the v1 pre-registered whistle results intact and adds the exploratory v2 follow-up", () => {
    expect(pcDoubleWhistleHashes.hypothesis).toBe(
      "b1a9f1696991364f45310aa30609ea7f5d2fef7fe3f9e52b967621924187fc72",
    );
    expect(pcDoubleWhistleComparison.find((row) => row.id === "double-30-60-quiet")?.predictions).toBe("13");
    expect(pcDoubleWhistleComparison.find((row) => row.id === "double-30-60-quiet")?.prf15).toBe(
      "0.077 / 0.125 / 0.095",
    );
    expect(pcDoubleWhistleSpectrograms.map((item) => item.src)).toEqual([
      "/evals/pc-double-whistle-audio/F10_pc08_4812s.png",
      "/evals/pc-double-whistle-audio/F10_pc01_730s.png",
    ]);
    expect(en["evals.whistle.v2.title"]).toBe("Exploratory follow-up (v2 tuning pass on F10)");
    expect(es["evals.whistle.v2.title"]).toBe("Seguimiento exploratorio (ajuste v2 en F10)");
    expect(en["evals.whistle.v2.caveat"]).toContain("high overfit risk");
    expect(es["evals.whistle.v2.caveat"]).toContain("alto riesgo de sobreajuste");
    expect(en["evals.whistle.v2.caveat"]).toContain("*exploratory*");
    expect(es["evals.whistle.v2.hypothesis.body"]).toContain("*Hipótesis*");
    expect(en["evals.whistle.v2.pcf.body"]).toContain("6 PCF+");
    expect(en["evals.whistle.v2.pcf.body"]).toContain("29/37");
    expect(pcDoubleWhistleV2Comparison.map((row) => row.id)).toEqual(["v1-primary", "v2-locked", "v2-two-tier"]);
    expect(pcDoubleWhistleV2Comparison.find((row) => row.id === "v1-primary")).toMatchObject({
      predictions: "13",
      precision: "0.077",
      recall: "0.125 (1/8)",
      f1: "0.095",
      exploratory: false,
    });
    expect(pcDoubleWhistleV2Comparison.find((row) => row.id === "v2-locked")).toMatchObject({
      predictions: "37",
      precision: "0.216 (21.6%)",
      recall: "1.000 (8/8)",
      f1: "0.356",
      medianError: "0.89 s",
      runtime: "~34 s",
      cost: "$0",
      exploratory: true,
    });
    expect(pcDoubleWhistleV2Comparison.find((row) => row.id === "v2-two-tier")).toMatchObject({
      predictions: "36",
      precision: "0.222 (22.2%)",
      recall: "1.000 (8/8)",
      f1: "0.364",
      exploratory: true,
    });
    expect(pcDoubleWhistleV2PerPc).toHaveLength(8);
    expect(pcDoubleWhistleV2PerPc.filter((row) => row.v1Result === "hit")).toHaveLength(1);
    expect(pcDoubleWhistleV2PerPc.every((row) => row.v2Result === "hit")).toBe(true);
    expect(pcDoubleWhistleV2PerPc[0]).toMatchObject({
      startSeconds: "730.413",
      v2W1: "673.40",
      v2W2: "729.16",
      gap: "55.76",
    });
    expect(pcDoubleWhistleV2PerPc[7]).toMatchObject({
      startSeconds: "4812.056",
      v2W2: "4813.06",
    });
    expect(pcDoubleWhistleV2Spectrograms.map((item) => item.src)).toEqual([
      "/evals/pc-double-whistle-audio/F10_pc01_730s_v2.png",
      "/evals/pc-double-whistle-audio/F10_pc08_4812s_v2.png",
    ]);
    expect(pcDoubleWhistleV2Spectrograms.every((item) => item.width === 1280 && item.height === 560)).toBe(
      true,
    );
  });

  it("publishes sanitized exploratory v2 whistle artifacts", () => {
    expect(pcDoubleWhistleV2Artifacts.map((artifact) => artifact.fileName)).toEqual([
      "v2-ablation-summary-2026-12-26.csv",
      "v2-per-pc-2026-12-26.csv",
      "v2-locked-candidate-config-2026-12-26.json",
    ]);

    for (const artifact of pcDoubleWhistleV2Artifacts) {
      const contents = readFileSync(join(whistlePublicRoot, artifact.fileName), "utf8");
      for (const needle of sanitizationNeedles) {
        expect(contents).not.toMatch(needle);
      }
    }

    const ablationCsv = readFileSync(join(whistlePublicRoot, "v2-ablation-summary-2026-12-26.csv"), "utf8");
    expect(ablationCsv.trim().split("\n")).toHaveLength(325);
    expect(ablationCsv).toContain("pair__bf30_dur20_con6__v1__gap20-75");
    expect(ablationCsv).toContain("exploratory");

    const perPcCsv = readFileSync(join(whistlePublicRoot, "v2-per-pc-2026-12-26.csv"), "utf8");
    expect(perPcCsv.trim().split("\n")).toHaveLength(9);
    expect(perPcCsv).toContain("729.16");
    expect(perPcCsv).toContain("4813.06");
    expect(perPcCsv).toContain("COG");

    const lockedConfig = readFileSync(
      join(whistlePublicRoot, "v2-locked-candidate-config-2026-12-26.json"),
      "utf8",
    );
    expect(lockedConfig).toContain("\"n_pred\": 37");
    expect(lockedConfig).toContain("F10.json");
    expect(lockedConfig).toContain("0.2162");
    expect(lockedConfig).toContain("F10");
    expect(lockedConfig).not.toContain("/workspace");

    for (const spectrogram of pcDoubleWhistleV2Spectrograms) {
      const fileName = spectrogram.src.split("/").pop();
      expect(fileName).toBeTruthy();
      const bytes = readFileSync(join(whistlePublicRoot, fileName ?? ""));
      expect(bytes.byteLength).toBeGreaterThan(1000);
    }
  });

  it("keeps the verified Clef PC metrics, hashes, and keyframes", () => {
    expect(clefPcComparison.find((row) => row.id === "clef-flash-f4")?.f1).toBe("0.470");
    expect(clefPcComparison.find((row) => row.id === "clef-flash-f4")?.counts).toBe("27 / 51 / 10");
    expect(clefPcComparison.find((row) => row.id === "clef-2-f4")?.f1).toBe("0.431");
    expect(clefPcComparison.find((row) => row.id === "clef-2-f4")?.counts).toBe("11 / 3 / 26");
    expect(clefPcComparison.find((row) => row.id === "clef-2-f4")?.windowAuc).toBe("0.886");
    expect(clefPcComparison.find((row) => row.id === "clef-flash-f4")?.windowAuc).toBe("0.816");
    expect(clefPcComparison.find((row) => row.id === "clef-2-f16")?.ran).toBe(false);
    expect(clefPcComparison.find((row) => row.id === "gemini-decision-2")?.ran).toBe(false);
    expect(clefPcPerMatch.map((row) => row.match)).toEqual(["F3", "F4", "F10", "F12", "F13"]);
    expect(clefPcPerMatch.find((row) => row.match === "F13")?.clef2PrecisionRecall).toBe("— / 0.000");
    expect(clefPcSensitivity.map((row) => row.cut)).toEqual(["0.40", "0.45", "0.50", "0.60", "0.65", "0.75"]);
    expect(clefPcSensitivity.find((row) => row.cut === "0.75")?.flashPrecisionRecallF1).toBe(
      "0.686 / 0.649 / 0.667",
    );
    expect(clefPcSensitivity.find((row) => row.cut === "0.45")?.clef2PrecisionRecallF1).toBe(
      "0.556 / 0.676 / 0.610",
    );
    expect(clefPcHashes.hypothesis).toBe(
      "2174ae584d5f5059aaadb5ff65973dcfb0be84869bd9e56b182f779cd0286c6b",
    );
    expect(clefPcHashes.prompt).toBe("1ce6d34cf2b80e8864bc27a5687558e6859e301c3f70423223aa999855a4ee9a");
    expect(clefPcKeyframes.map((item) => item.src)).toEqual([
      "/evals/clef-pc-detection/S1_F3_t757.jpg",
      "/evals/clef-pc-detection/S2_F4_t769.jpg",
      "/evals/clef-pc-detection/S4_F10_t2885.jpg",
      "/evals/clef-pc-detection/S6_F13_t551.jpg",
      "/evals/clef-pc-detection/S7_F4_t3657.jpg",
    ]);
    expect(clefPcKeyframes.every((item) => item.width === 1024 && item.height === 576)).toBe(true);
    expect(clefPcKeyframes.find((item) => item.id === "s7-f4")?.lookalikeFalsePositive).toBe(true);
  });

  it("publishes sanitized Clef PC artifacts", () => {
    expect(clefPcArtifacts.map((artifact) => artifact.fileName)).toEqual([
      "summary-2026-12-25.json",
      "summary-2026-12-25.csv",
      "per-match-metrics-2026-12-25.csv",
      "per-pc-breakdown-2026-12-25.csv",
      "detections-breakdown-2026-12-25.csv",
      "threshold-sensitivity-exploratory-2026-12-25.csv",
      "window-ranking-2026-12-25.csv",
    ]);

    for (const artifact of clefPcArtifacts) {
      const contents = readFileSync(join(clefPublicRoot, artifact.fileName), "utf8");
      for (const needle of sanitizationNeedles) {
        expect(contents).not.toMatch(needle);
      }
    }

    const summaryJson = readFileSync(join(clefPublicRoot, "summary-2026-12-25.json"), "utf8");
    expect(summaryJson).toContain("2174ae584d5f5059aaadb5ff65973dcfb0be84869bd9e56b182f779cd0286c6b");
    expect(summaryJson).toContain("0.4696");
    expect(summaryJson).toContain("F13");
    expect(summaryJson).toContain("PCF = PC-causing foul");

    const perMatchCsv = readFileSync(join(clefPublicRoot, "per-match-metrics-2026-12-25.csv"), "utf8");
    expect(perMatchCsv).toContain("clef-flash_f4,F3,12,16");
    expect(perMatchCsv).toContain("clef-2_f4,F13,4,0");

    const perPcCsv = readFileSync(join(clefPublicRoot, "per-pc-breakdown-2026-12-25.csv"), "utf8");
    expect(perPcCsv).toContain("PWC");
    expect(perPcCsv).toContain("UCB");
    expect(perPcCsv).toContain("COG");
    expect(perPcCsv).toContain("OGI");

    for (const keyframe of clefPcKeyframes) {
      const fileName = keyframe.src.split("/").pop();
      expect(fileName).toBeTruthy();
      const bytes = readFileSync(join(clefPublicRoot, fileName ?? ""));
      expect(bytes.byteLength).toBeGreaterThan(1000);
    }
  });
});
