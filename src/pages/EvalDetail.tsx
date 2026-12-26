import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import PatternedBackground from "@/components/PatternedBackground";
import SectionEyebrow from "@/components/SectionEyebrow";
import ClefPcDetectionEval from "@/components/evals/ClefPcDetectionEval";
import PcDoubleWhistleAudioEval from "@/components/evals/PcDoubleWhistleAudioEval";
import {
  AVA_GAME_METADATA_SLUG,
  AVA_PRODUCT_PATH,
  CLEF_PC_DETECTION_SLUG,
  EVALS_INDEX_PATH,
  PC_DOUBLE_WHISTLE_AUDIO_SLUG,
  avaGameMetadataArtifacts,
  avaGameMetadataComparison,
  avaGameMetadataHashes,
  avaGameMetadataPerItem,
  avaGameMetadataSensitivity,
  findEvalSuite,
} from "@/content/evals";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n/types";
import NotFound from "@/pages/NotFound";

const headerClassName = "container mx-auto flex h-12 max-w-6xl items-center justify-between px-6 md:px-8";

const quietLinkClassName =
  "inline-flex min-h-11 cursor-pointer items-center text-sm text-muted-foreground link-underline hover:text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring";

const stickyFirstColumnClassName = "sticky left-0 z-10 bg-card";

const tableScrollClassName = "-mx-6 overflow-x-auto border-y border-border bg-card md:mx-0 md:border";

const comparisonMetricColumnClassName = `${stickyFirstColumnClassName} w-[7.25rem] max-w-[7.25rem] px-3 py-3 font-medium md:w-auto md:max-w-none`;

const comparisonModelColumnClassName =
  "w-[11.25rem] min-w-[11.25rem] max-w-[11.25rem] px-3 py-3 align-top md:w-auto md:min-w-[12rem] md:max-w-none";

const perItemFilenameColumnClassName = `${stickyFirstColumnClassName} w-[9.5rem] min-w-[9.5rem] max-w-[9.5rem] px-3 py-2 md:w-auto md:min-w-[14rem] md:max-w-none`;

const perItemValueColumnClassName =
  "min-w-[10.5rem] max-w-[10.5rem] px-3 py-2 font-mono text-xs text-foreground [overflow-wrap:anywhere] md:min-w-[11rem] md:max-w-none";

const comparisonMetrics: ReadonlyArray<{
  key: TranslationKey;
  read: (column: (typeof avaGameMetadataComparison)[number]) => string;
}> = [
  { key: "evals.detail.metric.homeAwayNormalized", read: (column) => column.homeAwayNormalized },
  { key: "evals.detail.metric.homeAwayExact", read: (column) => column.homeAwayExact },
  {
    key: "evals.detail.metric.dateExact",
    read: (column) => `${column.dateExact} (${column.dateExactDatedNames})`,
  },
  { key: "evals.detail.metric.datePm1", read: (column) => column.datePlusMinusOneDay },
  { key: "evals.detail.metric.latency", read: (column) => column.medianLatency },
  { key: "evals.detail.metric.runCost", read: (column) => column.runCost },
  { key: "evals.detail.metric.unitCost", read: (column) => column.unitCostPerMatch },
  { key: "evals.detail.metric.errors", read: (column) => column.errors },
];

const findingKeys: ReadonlyArray<{ titleKey: TranslationKey; bodyKey: TranslationKey }> = [
  {
    titleKey: "evals.detail.findings.calibration.title",
    bodyKey: "evals.detail.findings.calibration.body",
  },
  { titleKey: "evals.detail.findings.year.title", bodyKey: "evals.detail.findings.year.body" },
  { titleKey: "evals.detail.findings.swap.title", bodyKey: "evals.detail.findings.swap.body" },
  { titleKey: "evals.detail.findings.grok.title", bodyKey: "evals.detail.findings.grok.body" },
];

const hypothesisKeys: TranslationKey[] = [
  "evals.detail.method.h1",
  "evals.detail.method.h2",
  "evals.detail.method.h3",
  "evals.detail.method.h4",
  "evals.detail.method.h5",
];

const limitKeys: TranslationKey[] = [
  "evals.detail.limits.n",
  "evals.detail.limits.format",
  "evals.detail.limits.colour",
  "evals.detail.limits.hypotheses",
];

function HashRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
      <p className="mt-1 break-all font-mono text-xs text-foreground">{value}</p>
    </div>
  );
}

/** Public route: `/evals/:slug` — one completed eval suite. */
const EvalDetail = () => {
  const { t } = useLanguage();
  const { slug } = useParams();
  const suite = findEvalSuite(slug);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = suite ? t(suite.documentTitleKey) : previousTitle;
    return () => {
      document.title = previousTitle;
    };
  }, [suite, t]);

  if (!suite) {
    return <NotFound />;
  }

  if (suite.slug === PC_DOUBLE_WHISTLE_AUDIO_SLUG) {
    return <PcDoubleWhistleAudioEval suite={suite} />;
  }

  if (suite.slug === CLEF_PC_DETECTION_SLUG) {
    return <ClefPcDetectionEval suite={suite} />;
  }

  if (suite.slug !== AVA_GAME_METADATA_SLUG) {
    return <NotFound />;
  }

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
        <p className="mb-6 text-sm text-muted-foreground">{t("evals.detail.subtitle")}</p>

        <section className="mb-4 border border-muted-foreground bg-card px-4 py-5 md:px-5">
          <p className="text-sm leading-relaxed text-foreground">{t("evals.detail.verdict")}</p>
        </section>
        <p className="mb-12 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t("evals.detail.scope")}</p>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.comparison.title")}
          </SectionEyebrow>
          <div className={tableScrollClassName}>
            <table className="w-max min-w-full border-collapse text-left md:w-full">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className={comparisonMetricColumnClassName}>
                    {t("evals.detail.comparison.metric")}
                  </th>
                  {avaGameMetadataComparison.map((column) => (
                    <th key={column.id} className={`${comparisonModelColumnClassName} font-medium`}>
                      <span className="block text-foreground [overflow-wrap:anywhere] md:whitespace-nowrap md:[overflow-wrap:normal]">
                        {t(column.modelKey)}
                      </span>
                      <span className="mt-1 block font-normal normal-case tracking-normal">
                        {t(column.roleKey)}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonMetrics.map((metric) => (
                  <tr key={metric.key} className="border-b border-border last:border-b-0">
                    <th
                      className={`${comparisonMetricColumnClassName} py-2.5 text-left text-xs text-foreground`}
                    >
                      {t(metric.key)}
                    </th>
                    {avaGameMetadataComparison.map((column) => (
                      <td
                        key={column.id}
                        className={`${comparisonModelColumnClassName} py-2.5 font-mono text-xs tabular-nums text-foreground [overflow-wrap:anywhere] md:whitespace-nowrap md:[overflow-wrap:normal]`}
                      >
                        {metric.read(column)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.sensitivity.title")}
          </SectionEyebrow>
          <div className={tableScrollClassName}>
            <table className="w-max min-w-full border-collapse text-left md:w-full">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className={`${stickyFirstColumnClassName} px-3 py-3 font-medium`}>
                    {t("evals.detail.sensitivity.variant")}
                  </th>
                  <th className="px-3 py-3 font-medium">{t("evals.detail.sensitivity.baseline")}</th>
                  <th className="px-3 py-3 font-medium">{t("evals.detail.sensitivity.candidate")}</th>
                  <th className="px-3 py-3 font-medium">{t("evals.detail.method.results")}</th>
                </tr>
              </thead>
              <tbody>
                {avaGameMetadataSensitivity.map((row) => (
                  <tr key={row.variant} className="border-b border-border last:border-b-0">
                    <th
                      className={`${stickyFirstColumnClassName} px-3 py-2.5 text-left font-mono text-xs font-medium text-foreground`}
                    >
                      {row.variant}
                    </th>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.baselineNormalized}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.candidateNormalized}
                    </td>
                    <td className="px-3 py-2.5 text-xs text-muted-foreground">{t(row.noteKey)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.findings.title")}
          </SectionEyebrow>
          <ol className="space-y-5">
            {findingKeys.map((finding) => (
              <li key={finding.titleKey} className="min-w-0">
                <h3 className="mb-1 text-sm font-medium text-foreground">{t(finding.titleKey)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{t(finding.bodyKey)}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{t("evals.detail.findings.colour")}</p>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.method.title")}
          </SectionEyebrow>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.detail.method.hypothesis")}</h3>
          <ul className="mb-6 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {hypothesisKeys.map((hypothesisKey) => (
              <li key={hypothesisKey}>{t(hypothesisKey)}</li>
            ))}
          </ul>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.detail.method.process")}</h3>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{t("evals.detail.method.processBody")}</p>
          <div className="mb-8 grid gap-4 sm:grid-cols-2">
            <HashRow label={t("evals.detail.method.hash.dataset")} value={avaGameMetadataHashes.dataset} />
            <HashRow label={t("evals.detail.method.hash.scorer")} value={avaGameMetadataHashes.scorer} />
            <HashRow label={t("evals.detail.method.hash.grokPrompt")} value={avaGameMetadataHashes.grokPrompt} />
            <HashRow label={t("evals.detail.method.hash.jevPrompt")} value={avaGameMetadataHashes.jevPrompt} />
          </div>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.detail.method.results")}</h3>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{t("evals.detail.method.resultsBody")}</p>
          <div className={tableScrollClassName}>
            <table className="w-max min-w-full border-collapse text-left md:w-full">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className={`${perItemFilenameColumnClassName} py-3 font-medium`}>
                    {t("evals.detail.items.filename")}
                  </th>
                  <th className="min-w-[10.5rem] px-3 py-3 font-medium md:min-w-[11rem]">{t("evals.detail.items.truth")}</th>
                  <th className="min-w-[10.5rem] px-3 py-3 font-medium md:min-w-[11rem]">{t("evals.detail.items.jev114")}</th>
                  <th className="min-w-[10.5rem] px-3 py-3 font-medium md:min-w-[11rem]">{t("evals.detail.items.jev116")}</th>
                  <th className="min-w-[10.5rem] px-3 py-3 font-medium md:min-w-[11rem]">{t("evals.detail.items.grok")}</th>
                  <th className="px-3 py-3 font-medium">{t("evals.detail.items.confidence")}</th>
                </tr>
              </thead>
              <tbody>
                {avaGameMetadataPerItem.map((item) => {
                  const expanded = expandedItemId === item.id;
                  return (
                    <tr key={item.id} className="border-b border-border align-top last:border-b-0">
                      <td className={perItemFilenameColumnClassName}>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setExpandedItemId(expanded ? null : item.id)}
                          className="min-h-11 w-full min-w-0 cursor-pointer break-words text-left font-mono text-xs text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring"
                        >
                          {item.fileName}
                        </button>
                        {expanded ? (
                          <p className="mt-1 text-xs text-muted-foreground">{item.bothNormFlip}</p>
                        ) : null}
                      </td>
                      <td className={perItemValueColumnClassName}>{item.truth}</td>
                      <td className={perItemValueColumnClassName}>{item.predJev114}</td>
                      <td className={perItemValueColumnClassName}>{item.predJev116}</td>
                      <td className={perItemValueColumnClassName}>{item.predGrok420}</td>
                      <td className="whitespace-nowrap px-3 py-2 font-mono text-xs tabular-nums text-foreground">
                        <span className="block">
                          {t("evals.detail.items.home")} {item.homeConf114}→{item.homeConf116}
                        </span>
                        <span className="block">
                          {t("evals.detail.items.away")} {item.awayConf114}→{item.awayConf116}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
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
            {avaGameMetadataArtifacts.map((artifact) => (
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

export default EvalDetail;
