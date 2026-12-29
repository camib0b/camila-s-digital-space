import { describe, expect, it } from "vitest";
import { homeEarlierRoleIds, homeHockeyFacts, homeSmallTools } from "@/content/home";
import { cvGrowthJobs, cvGrowthProjects } from "@/content/cvGrowth";
import { AVA_WAITLIST_HREF } from "@/content/personalProjects";
import en from "@/i18n/en";
import es from "@/i18n/es";

const homeKeys = [
  "hero.lead",
  "hero.contact",
  "hero.cv",
  "hero.cta.lookout",
  "home.caseStudy.title",
  "home.caseStudy.body",
  "home.caseStudy.published",
  "home.caseStudy.presentation.caption",
  "home.caseStudy.carpeta.caption",
  "home.evals.line",
  "home.acfin.body",
  "hockey.player.fact",
  "hockey.fehoch.fact",
  "hockey.clubUc.videoFact",
  "hockey.national.videoFact",
  "experience.finapsys.description",
  "experience.a3.description",
  "experience.visionary.description",
  "personalProjects.capital",
  "personalProjects.concat",
  "personalProjects.xmlViz",
  "home.contact.line",
] as const;

const growthKeys = [
  "cv.growth.role",
  "cv.growth.summary",
  "cv.growth.skills",
  "cv.growth.acfin.bullet1",
  "cv.growth.acfin.bullet2",
  "cv.growth.pipeline.description",
  "cv.growth.pipeline.carpeta",
  "cv.growth.pipeline.ava",
  "cv.growth.capital.description",
  "cv.growth.a3.title",
  "cv.growth.a3.bullet",
] as const;

const bannedPhrases = [
  "power bi",
  "larrainvial",
  "larrain",
  "passionate",
  "leveraged",
  "investor reporting",
  "flagship",
  "end-to-end",
  "small on purpose",
  "building the tools i needed",
];

function joined(source: Record<string, string>, keys: readonly string[]): string {
  return keys.map((key) => source[key]).join("\n");
}

describe("home copy", () => {
  it("keeps earlier roles and small tools in the requested order", () => {
    expect([...homeEarlierRoleIds]).toEqual(["finapsys", "a3", "visionary"]);
    expect(homeSmallTools.map((tool) => tool.id)).toEqual(["capital", "concat", "xml-viz"]);
    expect(homeHockeyFacts.map((fact) => fact.id)).toEqual([
      "player",
      "fehoch",
      "clubUcVideo",
      "nationalVideo",
    ]);
  });

  it("says each home-page figure once and does not invent ACFIN figures", () => {
    const home = joined(en, homeKeys);
    expect(home.match(/2 teams/g)).toEqual(["2 teams"]);
    expect(home.match(/April 2026/g)).toEqual(["April 2026"]);
    expect(home.match(/175 clips/g)).toEqual(["175 clips"]);
    expect(home.match(/23 matches/g)).toEqual(["23 matches"]);
    expect(home).not.toMatch(/30 minutes|50 minutes|minutes to 5/);
    expect(home).not.toMatch(/8 factoring clients|\b8 clientes de factoring\b/);
    expect(en["home.acfin.body"]).toContain("factoring and revolving cards");
    expect(home.match(/11-hotel/g)).toEqual(["11-hotel"]);
    expect(en["hero.lead"]).toBe(
      "UC engineering student. At ACFIN I build analytics products for structured-credit portfolios. I also build AVA, a field-hockey video-analysis app, and run carpeta.cl.",
    );
    expect(en["hero.cta.lookout"]).toBe(
      "Looking for growth, product, and ops engineering roles after I graduate.",
    );
    expect(es["hero.lead"]).toBe(
      "Estudiante de ingeniería UC. En ACFIN construyo productos de analítica para portafolios de crédito estructurado. También construyo AVA, una app de análisis de video de hockey césped, y opero carpeta.cl.",
    );
    expect(es["hero.cta.lookout"]).toBe(
      "Busco roles de growth, producto y ops engineering después de titularme.",
    );
    expect(en["hero.cta.lookout"]).not.toMatch(/20\d\d/);
    expect(es["hero.cta.lookout"]).not.toMatch(/20\d\d/);
    expect(en["hero.lead"]).not.toMatch(/revenue|larrain|power bi/i);
    expect(en["home.caseStudy.body"]).toBe("I tag match footage in AVA and publish the clips on carpeta.cl.");
    expect(en["home.contact.line"]).toBe("Email is the best way to reach me.");
    expect(es["home.contact.line"]).toBe("La mejor forma de contactarme es por correo.");
    expect(en["home.evals.line"]).toBe(
      "I test models before they go into AVA. The first upgrade I tested was held back.",
    );
    expect(es["home.evals.line"]).toBe(
      "Pruebo modelos antes de que entren a AVA. La primera actualización que probé quedó en pausa.",
    );
    expect(en["home.acfin.body"]).toBe(
      "Since Feb 2026. I build analytics products for different types of structured-credit portfolios, including factoring and revolving cards, which means learning how each one's balances and credit metrics are defined.",
    );
    expect(es["home.acfin.body"]).toBe(
      "Desde feb 2026. Construyo productos de analítica para distintos tipos de portafolios de crédito estructurado, incluidos factoring y tarjetas revolving, lo que implica entender cómo se definen los saldos y métricas de crédito de cada uno.",
    );
    expect(en["hockey.national.videoFact"]).toBe(
      "Video analyst with Las Diablas, and video analyst with Team Chile's staff at the FIH Women's Junior World Cup, Santiago 2025.",
    );
    expect(es["hockey.national.videoFact"]).toBe(
      "Videoanalista con Las Diablas, y videoanalista en el staff de Chile en el Mundial Junior Femenino FIH, Santiago 2025.",
    );
    expect(joined(en, homeKeys)).not.toMatch(/\bFounder\b/);
    expect(en["home.caseStudy.body"]).not.toMatch(/30|175|2 teams/);
    expect(en["hockey.national.videoFact"]).not.toMatch(/AVA|carpeta/);
    expect(en["personalProjects.publishingPipeline.diagram.list.6"]).not.toMatch(/Grok Bot/);
    expect(en["personalProjects.publishingPipeline.diagram.step6.title"]).toBe("Upload");
    expect(en["personalProjects.publishingPipeline.diagram.r2.title"]).toBe("Video storage (Cloudflare R2)");
    expect(es["personalProjects.publishingPipeline.diagram.r2.title"]).toBe(
      "Almacenamiento de video (Cloudflare R2)",
    );
    expect(en["personalProjects.smallTools.label"]).toBe("Small tools");
    expect(es["personalProjects.smallTools.label"]).toBe("Herramientas");

    expect(en["home.acfin.body"].toLowerCase()).not.toMatch(/intern|hour|rollout|dashboard/);
  });

  it("keeps the analytics CV and adds the growth variant beside it", () => {
    expect(en["cv.a3.title"]).toBe("Hotel asset reporting");
    expect(en["cv.a3.period"]).toBe("Summer Internship 2023");
    expect(en["cv.acfin.bullet1"].startsWith("Investor-facing analytics")).toBe(true);
    expect(en["cv.growth.a3.title"]).toBe("Asset management intern");
    expect(en["cv.growth.a3.period"]).toBe("Summer 2023");
    expect(en["cv.growth.acfin.bullet1"]).toBe(
      "Built and automated the analytics layer across different structured-credit portfolios, including factoring and revolving cards, with reconciled multi-currency books.",
    );
    expect(en["cv.growth.pipeline.ava"]).toBe(
      "Built AVA, a tagging-to-clips pipeline used across 23 matches and 175 clips.",
    );
    expect(en["cv.publishingPipeline.description"]).not.toMatch(/30 minutes|50 minutes|minutes to 5/);
    expect(es["cv.publishingPipeline.description"]).not.toMatch(/30 minutos|50 minutos|minutos a 5/);
    expect(en["ava.hero.proof"]).not.toMatch(/30 minutes|50 minutes|minutes to 5/);
    expect(es["ava.hero.proof"]).not.toMatch(/30 minutos|50 minutos|minutos a 5/);
    expect(en["cv.growth.pipeline.carpeta"]).toContain("Founded and run");
    expect(en["cv.growth.pipeline.carpeta"]).toContain("both with me since April 2026");
    expect(en["cv.growth.summary"]).toBe("Analytics automation at a structured-credit firm.");
    expect(en["cv.growth.capital.description"]).toBe(
      "Portfolio analytics: returns versus a benchmark, risk, and look-through exposure, automated.",
    );
    expect(es["cv.growth.summary"]).toBe("Automatización de analítica en una firma de crédito estructurado.");
    expect(es["cv.growth.acfin.bullet2"].startsWith("Lancé productos")).toBe(true);
    expect(cvGrowthJobs.map((job) => job.id)).toEqual(["acfin", "finapsys", "a3", "visionary"]);
    expect(cvGrowthProjects.map((project) => project.id)).toEqual(["pipeline", "capital", "fleetOptimizer"]);
    expect(cvGrowthProjects[0]?.externalHref).toBe("https://carpeta.cl/");

    const acfinJob = cvGrowthJobs.find((job) => job.id === "acfin");
    expect(acfinJob?.technologies).toEqual([]);
    expect(acfinJob?.bulletKeys.join(" ")).not.toMatch(/Looker|BigQuery|Power BI/);

    const pipeline = cvGrowthProjects.find((project) => project.id === "pipeline");
    expect(pipeline?.waitlistHref).toBe(AVA_WAITLIST_HREF);
    expect(pipeline?.bulletKeys).toEqual(["cv.growth.pipeline.carpeta", "cv.growth.pipeline.ava"]);
  });

  it("avoids banned phrases in the new English and Spanish copy", () => {
    const english = joined(en, [...homeKeys, ...growthKeys]);
    const spanish = joined(es, [...homeKeys, ...growthKeys]);
    for (const phrase of bannedPhrases) {
      expect(english.toLowerCase()).not.toContain(phrase);
      expect(spanish.toLowerCase()).not.toContain(phrase);
    }
    expect(es["home.caseStudy.published"]).toContain("abril de 2026");
    expect(es["home.caseStudy.body"]).toBe(
      "Etiqueto el video del partido en AVA y publico los clips en carpeta.cl.",
    );
    expect(es["cv.growth.a3.title"]).toBe("Practicante de asset management");
    expect(en["personalProjects.xmlViz"]).not.toMatch(/\bin;|\bout\b/);
  });
});
