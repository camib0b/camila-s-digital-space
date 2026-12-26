import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import PatternedBackground from "@/components/PatternedBackground";
import SectionEyebrow from "@/components/SectionEyebrow";
import {
  AVA_PRODUCT_PATH,
  EVALS_INDEX_PATH,
  clefPcArtifacts,
  clefPcComparison,
  clefPcHashes,
  clefPcKeyframes,
  clefPcPerMatch,
  clefPcSensitivity,
  type EvalSuiteSummary,
} from "@/content/evals";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n/types";

const headerClassName = "container mx-auto flex h-12 max-w-6xl items-center justify-between px-6 md:px-8";

const quietLinkClassName =
  "inline-flex min-h-11 cursor-pointer items-center text-sm text-muted-foreground link-underline hover:text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring";

const stickyFirstColumnClassName = "sticky left-0 z-10 bg-card";

const tableScrollClassName = "-mx-6 overflow-x-auto border-y border-border bg-card md:mx-0 md:border";

const comparisonConfigColumnClassName = `${stickyFirstColumnClassName} w-[9.5rem] min-w-[9.5rem] max-w-[9.5rem] px-3 py-3 md:w-[14rem] md:min-w-[14rem] md:max-w-[14rem]`;

const comparisonValueColumnClassName =
  "min-w-[6.5rem] px-2 py-2.5 font-mono text-xs tabular-nums text-foreground [overflow-wrap:anywhere] md:min-w-0 md:px-2 md:whitespace-nowrap md:[overflow-wrap:normal]";

const comparisonErrorColumnClassName =
  "min-w-[8.5rem] max-w-[12rem] px-2 py-2.5 font-mono text-xs text-foreground [overflow-wrap:anywhere] md:min-w-[10rem] md:max-w-[14rem]";

const perMatchColumnClassName = `${stickyFirstColumnClassName} w-[4.5rem] min-w-[4.5rem] max-w-[4.5rem] px-3 py-2 md:w-auto md:min-w-[5.5rem] md:max-w-none`;

const failureModeKeys: ReadonlyArray<{ titleKey: TranslationKey; bodyKey: TranslationKey }> = [
  {
    titleKey: "evals.clef.failure.flashFn.title",
    bodyKey: "evals.clef.failure.flashFn.body",
  },
  {
    titleKey: "evals.clef.failure.clef2Fn.title",
    bodyKey: "evals.clef.failure.clef2Fn.body",
  },
  {
    titleKey: "evals.clef.failure.flashFp.title",
    bodyKey: "evals.clef.failure.flashFp.body",
  },
  {
    titleKey: "evals.clef.failure.clef2Fp.title",
    bodyKey: "evals.clef.failure.clef2Fp.body",
  },
];

const hypothesisKeys: TranslationKey[] = [
  "evals.clef.method.h1",
  "evals.clef.method.h2",
  "evals.clef.method.h3",
  "evals.clef.method.h4",
  "evals.clef.method.h5",
];

const processKeys: TranslationKey[] = [
  "evals.clef.method.process.set",
  "evals.clef.method.process.windows",
  "evals.clef.method.process.tokens",
  "evals.clef.method.process.match",
];

const limitKeys: TranslationKey[] = [
  "evals.clef.limits.n",
  "evals.clef.limits.f13",
  "evals.clef.limits.fp",
  "evals.clef.limits.cost",
  "evals.clef.limits.dense",
];

function HashRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
      <p className="mt-1 break-all font-mono text-xs text-foreground">{value}</p>
    </div>
  );
}

function comparisonErrorLabel(
  row: (typeof clefPcComparison)[number],
  t: (key: TranslationKey) => string,
): string {
  if (row.id === "clef-2-f16") {
    return t("evals.clef.comparison.notRun");
  }
  if (row.id === "gemini-decision-2") {
    return t("evals.clef.comparison.notReachable");
  }
  return row.errors;
}

/** Public suite view: `/evals/clef-pc-detection`. */
const ClefPcDetectionEval = ({ suite }: { suite: EvalSuiteSummary }) => {
  const { t } = useLanguage();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = t(suite.documentTitleKey);
    return () => {
      document.title = previousTitle;
    };
  }, [suite.documentTitleKey, t]);

  return (
    <main className="relative min-h-screen bg-background">
      <PatternedBackground />
      <PageHeader
        backLabel={t("evals.back.index")}
        backTo={EVALS_INDEX_PATH}
        containerClassName={headerClassName}
      />
      <div className="container relative z-10 mx-auto max-w-6xl px-6 py-16 md:px-8">
        <p className="mb-6">
          <Link to={AVA_PRODUCT_PATH} className={quietLinkClassName}>
            {t("evals.productContext")}
          </Link>
        </p>

        <SectionEyebrow className="mb-2">{t("evals.eyebrow")}</SectionEyebrow>
        <h1 className="mb-2 text-2xl font-medium tracking-tight">{t(suite.titleKey)}</h1>
        <p className="mb-6 text-sm text-muted-foreground">{t("evals.clef.subtitle")}</p>

        <section className="mb-4 border border-muted-foreground bg-card px-4 py-5 md:px-5">
          <p className="mb-3">
            <span className="inline-flex min-h-7 max-w-full items-center border border-muted-foreground px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
              {t("evals.clef.verdict.badge")}
            </span>
          </p>
          <p className="text-sm leading-relaxed text-foreground">{t("evals.clef.verdict")}</p>
        </section>
        <p className="mb-12 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t("evals.clef.scope")}</p>

        <section id="comparison" className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.comparison.title")}
          </SectionEyebrow>
          <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.clef.comparison.caption")}
          </p>
          <div className={tableScrollClassName}>
            <table className="w-max min-w-full border-collapse text-left md:w-full">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className={`${comparisonConfigColumnClassName} font-medium`}>
                    {t("evals.clef.comparison.config")}
                  </th>
                  <th className="px-2 py-3 font-medium">{t("evals.clef.comparison.precision")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.clef.comparison.recall")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.clef.comparison.f1")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.clef.comparison.counts")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.clef.comparison.cost")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.clef.comparison.latency")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.clef.comparison.auc")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.clef.comparison.errors")}</th>
                </tr>
              </thead>
              <tbody>
                {clefPcComparison.map((row) => (
                  <tr key={row.id} className="border-b border-border last:border-b-0">
                    <th
                      className={`${comparisonConfigColumnClassName} py-2.5 text-left text-xs font-medium text-foreground`}
                    >
                      <span className="block [overflow-wrap:anywhere]">{t(row.configKey)}</span>
                    </th>
                    <td className={comparisonValueColumnClassName}>{row.precision}</td>
                    <td className={comparisonValueColumnClassName}>{row.recall}</td>
                    <td className={comparisonValueColumnClassName}>{row.f1}</td>
                    <td className={comparisonValueColumnClassName}>{row.counts}</td>
                    <td className={comparisonValueColumnClassName}>{row.costPerMatch}</td>
                    <td className={comparisonValueColumnClassName}>{row.medianLatency}</td>
                    <td className={comparisonValueColumnClassName}>{row.windowAuc}</td>
                    <td className={comparisonErrorColumnClassName}>{comparisonErrorLabel(row, t)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.clef.comparison.ranking")}
          </p>
        </section>

        <section id="keyframes" className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.clef.keyframe.title")}
          </SectionEyebrow>
          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.clef.keyframe.intro")}
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {clefPcKeyframes.map((keyframe) => (
              <figure
                key={keyframe.id}
                className={`min-w-0 border bg-card ${
                  keyframe.lookalikeFalsePositive ? "border-muted-foreground sm:col-span-2" : "border-muted-foreground"
                }`}
              >
                <figcaption className="border-b border-border px-4 py-3">
                  <h3 className="text-sm font-medium text-foreground">{t(keyframe.titleKey)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(keyframe.captionKey)}</p>
                </figcaption>
                <img
                  src={keyframe.src}
                  alt={t(keyframe.altKey)}
                  width={keyframe.width}
                  height={keyframe.height}
                  className="h-auto w-full"
                />
              </figure>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.clef.match.title")}
          </SectionEyebrow>
          <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t("evals.clef.match.caption")}</p>
          <div className={tableScrollClassName}>
            <table className="w-max min-w-full border-collapse text-left md:w-full">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className={`${perMatchColumnClassName} py-3 font-medium`}>{t("evals.clef.match.match")}</th>
                  <th className="px-3 py-3 font-medium">{t("evals.clef.match.gt")}</th>
                  <th className="min-w-[6.5rem] px-3 py-3 font-medium">{t("evals.clef.match.flashCandidates")}</th>
                  <th className="min-w-[7.5rem] px-3 py-3 font-medium">{t("evals.clef.match.flashCounts")}</th>
                  <th className="min-w-[7.5rem] px-3 py-3 font-medium">{t("evals.clef.match.flashPr")}</th>
                  <th className="min-w-[6.5rem] px-3 py-3 font-medium">{t("evals.clef.match.clef2Candidates")}</th>
                  <th className="min-w-[7.5rem] px-3 py-3 font-medium">{t("evals.clef.match.clef2Counts")}</th>
                  <th className="min-w-[7.5rem] px-3 py-3 font-medium">{t("evals.clef.match.clef2Pr")}</th>
                </tr>
              </thead>
              <tbody>
                {clefPcPerMatch.map((row) => (
                  <tr key={row.match} className="border-b border-border last:border-b-0">
                    <th
                      className={`${perMatchColumnClassName} py-2.5 text-left font-mono text-xs font-medium text-foreground`}
                    >
                      {row.match}
                    </th>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.groundTruth}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.flashCandidates}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.flashCounts}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.flashPrecisionRecall}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.clef2Candidates}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.clef2Counts}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.clef2PrecisionRecall}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.clef.failure.title")}
          </SectionEyebrow>
          <ol className="space-y-5">
            {failureModeKeys.map((failure) => (
              <li key={failure.titleKey} className="min-w-0">
                <h3 className="mb-1 text-sm font-medium text-foreground">{t(failure.titleKey)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{t(failure.bodyKey)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.clef.sensitivity.title")}
          </SectionEyebrow>
          <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.clef.sensitivity.caption")}
          </p>
          <div className={tableScrollClassName}>
            <table className="w-max min-w-full border-collapse text-left md:w-full">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className={`${stickyFirstColumnClassName} px-3 py-3 font-medium`}>
                    {t("evals.clef.sensitivity.cut")}
                  </th>
                  <th className="px-3 py-3 font-medium">{t("evals.clef.sensitivity.flash")}</th>
                  <th className="px-3 py-3 font-medium">{t("evals.clef.sensitivity.clef2")}</th>
                </tr>
              </thead>
              <tbody>
                {clefPcSensitivity.map((row) => (
                  <tr key={row.cut} className="border-b border-border last:border-b-0">
                    <th
                      className={`${stickyFirstColumnClassName} px-3 py-2.5 text-left font-mono text-xs font-medium tabular-nums text-foreground`}
                    >
                      {row.cut}
                      {row.isDefault ? (
                        <span className="mt-1 block font-sans font-normal text-muted-foreground">
                          {t("evals.clef.sensitivity.default")}
                        </span>
                      ) : null}
                    </th>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.flashPrecisionRecallF1}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.clef2PrecisionRecallF1}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.clef.sensitivity.best")}
          </p>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.method.title")}
          </SectionEyebrow>

          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{t("evals.clef.method.preregistered")}</p>
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <HashRow label={t("evals.clef.method.hash.hypothesis")} value={clefPcHashes.hypothesis} />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {t("evals.clef.method.registeredAt")}
              </p>
              <p className="mt-1 font-mono text-xs tabular-nums text-foreground">
                {t("evals.clef.method.registeredAtValue")}
              </p>
            </div>
            <HashRow label={t("evals.clef.method.hash.prompt")} value={clefPcHashes.prompt} />
            <HashRow label={t("evals.clef.method.hash.pipeline")} value={clefPcHashes.pipeline} />
          </div>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.detail.method.hypothesis")}</h3>
          <ul className="mb-6 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {hypothesisKeys.map((hypothesisKey) => (
              <li key={hypothesisKey}>{t(hypothesisKey)}</li>
            ))}
          </ul>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.detail.method.process")}</h3>
          <ol className="mb-6 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            {processKeys.map((processKey) => (
              <li key={processKey}>{t(processKey)}</li>
            ))}
          </ol>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.detail.method.results")}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("evals.clef.method.resultsBody")}</p>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.limits.title")}
          </SectionEyebrow>
          <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
            {limitKeys.map((limitKey) => (
              <li key={limitKey}>{t(limitKey)}</li>
            ))}
          </ul>
        </section>

        <section>
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.artifacts.title")}
          </SectionEyebrow>
          <ul className="space-y-1">
            {clefPcArtifacts.map((artifact) => (
              <li key={artifact.fileName}>
                <a href={artifact.href} download className={quietLinkClassName}>
                  {t(artifact.labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default ClefPcDetectionEval;
