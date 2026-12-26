import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  AVA_GAME_METADATA_SLUG,
  PC_DOUBLE_WHISTLE_AUDIO_SLUG,
  avaGameMetadataArtifacts,
  avaGameMetadataComparison,
  avaGameMetadataHashes,
  avaGameMetadataPerItem,
  avaGameMetadataSensitivity,
  evalSuitePath,
  evalSuites,
  findEvalSuite,
  pcDoubleWhistleArtifacts,
  pcDoubleWhistleComparison,
  pcDoubleWhistleHashes,
  pcDoubleWhistlePerPc,
  pcDoubleWhistleSpectrograms,
} from "@/content/evals";
import { AVA_EVALS_HREF, personalProjects } from "@/content/personalProjects";
import en from "@/i18n/en";
import es from "@/i18n/es";

const publicRoot = join(process.cwd(), "public/evals/ava-game-metadata");
const whistlePublicRoot = join(process.cwd(), "public/evals/pc-double-whistle-audio");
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
    expect(evalSuites).toHaveLength(2);
    expect(evalSuites.map((suite) => suite.slug)).toEqual([
      AVA_GAME_METADATA_SLUG,
      PC_DOUBLE_WHISTLE_AUDIO_SLUG,
    ]);
    expect(evalSuitePath(AVA_GAME_METADATA_SLUG)).toBe("/evals/ava-game-metadata");
    expect(evalSuitePath(PC_DOUBLE_WHISTLE_AUDIO_SLUG)).toBe("/evals/pc-double-whistle-audio");
    expect(findEvalSuite("ava-game-metadata")?.metricKeys).toContain("evals.suite.teamAccuracy");
    expect(findEvalSuite("pc-double-whistle-audio")?.verdict).toBe("conditional");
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

  it("does not claim later video suites or banned marketing language", () => {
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
});
