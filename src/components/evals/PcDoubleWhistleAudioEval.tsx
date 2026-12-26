import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import PatternedBackground from "@/components/PatternedBackground";
import SectionEyebrow from "@/components/SectionEyebrow";
import {
  AVA_PRODUCT_PATH,
  EVALS_INDEX_PATH,
  pcDoubleWhistleArtifacts,
  pcDoubleWhistleComparison,
  pcDoubleWhistleHashes,
  pcDoubleWhistlePerPc,
  pcDoubleWhistleSpectrograms,
  pcDoubleWhistleV2Artifacts,
  pcDoubleWhistleV2Comparison,
  pcDoubleWhistleV2PerPc,
  pcDoubleWhistleV2Spectrograms,
  type EvalSuiteSummary,
} from "@/content/evals";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n/types";

const headerClassName = "container mx-auto flex h-12 max-w-6xl items-center justify-between px-6 md:px-8";

const quietLinkClassName =
  "inline-flex min-h-11 cursor-pointer items-center text-sm text-muted-foreground link-underline hover:text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring";

const stickyFirstColumnClassName = "sticky left-0 z-10 bg-card";

const tableScrollClassName = "-mx-6 overflow-x-auto border-y border-border bg-card md:mx-0 md:border";

const comparisonSystemColumnClassName = `${stickyFirstColumnClassName} w-[9.5rem] min-w-[9.5rem] max-w-[9.5rem] px-3 py-3 md:w-[13.5rem] md:min-w-[13.5rem] md:max-w-[13.5rem]`;

const comparisonValueColumnClassName =
  "min-w-[7.25rem] px-2 py-2.5 font-mono text-xs tabular-nums text-foreground [overflow-wrap:anywhere] md:min-w-0 md:px-2 md:whitespace-nowrap md:[overflow-wrap:normal]";

const perPcStartColumnClassName = `${stickyFirstColumnClassName} w-[6.5rem] min-w-[6.5rem] max-w-[6.5rem] px-3 py-2 md:w-auto md:min-w-[7.5rem] md:max-w-none`;

const v2ComparisonSystemColumnClassName = `${stickyFirstColumnClassName} w-[10.5rem] min-w-[10.5rem] max-w-[10.5rem] px-3 py-3 md:w-[16rem] md:min-w-[16rem] md:max-w-[16rem]`;

const v2PerPcIndexColumnClassName = `${stickyFirstColumnClassName} w-[4.25rem] min-w-[4.25rem] max-w-[4.25rem] px-3 py-2 md:w-auto md:min-w-[4.5rem] md:max-w-none`;

const failureModeKeys: ReadonlyArray<{ titleKey: TranslationKey; bodyKey: TranslationKey }> = [
  {
    titleKey: "evals.whistle.failure.gap.title",
    bodyKey: "evals.whistle.failure.gap.body",
  },
  {
    titleKey: "evals.whistle.failure.precision.title",
    bodyKey: "evals.whistle.failure.precision.body",
  },
  {
    titleKey: "evals.whistle.failure.consecutive.title",
    bodyKey: "evals.whistle.failure.consecutive.body",
  },
];

const hypothesisKeys: TranslationKey[] = [
  "evals.whistle.method.h1",
  "evals.whistle.method.h2",
  "evals.whistle.method.h3",
];

const processKeys: TranslationKey[] = [
  "evals.whistle.method.process.audit",
  "evals.whistle.method.process.preregister",
  "evals.whistle.method.process.detector",
  "evals.whistle.method.process.score",
  "evals.whistle.method.process.diagnostics",
];

const limitKeys: TranslationKey[] = [
  "evals.whistle.limits.n",
  "evals.whistle.limits.silent",
  "evals.whistle.limits.alignment",
  "evals.whistle.limits.listen",
  "evals.whistle.limits.exploratory",
  "evals.whistle.limits.fusion",
];

const v2LimitKeys: TranslationKey[] = [
  "evals.whistle.v2.limits.overfit",
  "evals.whistle.v2.limits.audio",
  "evals.whistle.v2.limits.pcf",
  "evals.whistle.v2.limits.w1",
];

function HashRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
      <p className="mt-1 break-all font-mono text-xs text-foreground">{value}</p>
    </div>
  );
}

function ItalicTerms({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={`${part}-${index}`}>{part.slice(1, -1)}</em>;
        }
        return <span key={`${part}-${index}`}>{part}</span>;
      })}
    </>
  );
}

/** Public suite view: `/evals/pc-double-whistle-audio`. */
const PcDoubleWhistleAudioEval = ({ suite }: { suite: EvalSuiteSummary }) => {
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
        <p className="mb-6 text-sm text-muted-foreground">{t("evals.whistle.subtitle")}</p>

        <section className="mb-4 border border-muted-foreground bg-card px-4 py-5 md:px-5">
          <p className="mb-3">
            <span className="inline-flex min-h-7 max-w-full items-center border border-muted-foreground px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
              {t("evals.whistle.verdict.badge")}
            </span>
          </p>
          <p className="text-sm leading-relaxed text-foreground">{t("evals.whistle.verdict")}</p>
        </section>
        <p className="mb-12 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t("evals.whistle.scope")}</p>

        <section id="comparison" className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.comparison.title")}
          </SectionEyebrow>
          <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.whistle.comparison.caption")}
          </p>
          <div className={tableScrollClassName}>
            <table className="w-max min-w-full border-collapse text-left md:w-full">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className={`${comparisonSystemColumnClassName} font-medium`}>
                    {t("evals.whistle.comparison.system")}
                  </th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.comparison.predictions")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.comparison.prf10")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.comparison.prf15")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.comparison.prf30")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.comparison.medianError")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.comparison.runtime")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.comparison.cost")}</th>
                </tr>
              </thead>
              <tbody>
                {pcDoubleWhistleComparison.map((row) => (
                  <tr key={row.id} className="border-b border-border last:border-b-0">
                    <th
                      className={`${comparisonSystemColumnClassName} py-2.5 text-left text-xs font-medium text-foreground`}
                    >
                      <span className="block [overflow-wrap:anywhere]">{t(row.systemKey)}</span>
                      {row.exploratory ? (
                        <span className="mt-1 block font-normal text-muted-foreground">
                          {t("evals.whistle.comparison.exploratoryNote")}
                        </span>
                      ) : null}
                    </th>
                    <td className={comparisonValueColumnClassName}>{row.predictions}</td>
                    <td className={comparisonValueColumnClassName}>{row.prf10}</td>
                    <td className={comparisonValueColumnClassName}>{row.prf15}</td>
                    <td className={comparisonValueColumnClassName}>{row.prf30}</td>
                    <td className={comparisonValueColumnClassName}>{row.medianError}</td>
                    <td className={comparisonValueColumnClassName}>{row.runtime}</td>
                    <td className={comparisonValueColumnClassName}>{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="spectrograms" className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.whistle.spectrogram.title")}
          </SectionEyebrow>
          <p className="mb-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.whistle.spectrogram.intro")}
          </p>
          <ul className="mb-3 max-w-3xl space-y-1 text-sm leading-relaxed text-muted-foreground">
            <li>{t("evals.whistle.spectrogram.legend.start")}</li>
            <li>{t("evals.whistle.spectrogram.legend.detections")}</li>
            <li>{t("evals.whistle.spectrogram.legend.pairs")}</li>
          </ul>
          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.whistle.spectrogram.panHint")}
          </p>
          <div className="grid gap-8">
            {pcDoubleWhistleSpectrograms.map((spectrogram) => (
              <figure key={spectrogram.id} className="min-w-0 border border-muted-foreground bg-card">
                <figcaption className="border-b border-border px-4 py-3">
                  <h3 className="text-sm font-medium text-foreground">{t(spectrogram.titleKey)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {t(spectrogram.captionKey)}
                  </p>
                </figcaption>
                <div className="overflow-x-auto">
                  <img
                    src={spectrogram.src}
                    alt={t(spectrogram.altKey)}
                    width={spectrogram.width}
                    height={spectrogram.height}
                    className="h-auto w-full min-w-[64rem] md:min-w-0"
                  />
                </div>
                <p className="px-4 py-3">
                  <a
                    href={spectrogram.src}
                    target="_blank"
                    rel="noreferrer"
                    className={quietLinkClassName}
                  >
                    {t("evals.whistle.spectrogram.openFull")}
                  </a>
                </p>
              </figure>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.whistle.pc.title")}
          </SectionEyebrow>
          <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t("evals.whistle.pc.caption")}</p>
          <div className={tableScrollClassName}>
            <table className="w-max min-w-full border-collapse text-left md:w-full">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className={`${perPcStartColumnClassName} py-3 font-medium`}>{t("evals.whistle.pc.start")}</th>
                  <th className="px-3 py-3 font-medium">{t("evals.whistle.pc.club")}</th>
                  <th className="min-w-[9.5rem] px-3 py-3 font-medium">{t("evals.whistle.pc.single")}</th>
                  <th className="min-w-[10.5rem] px-3 py-3 font-medium">{t("evals.whistle.pc.primary")}</th>
                  <th className="min-w-[10.5rem] px-3 py-3 font-medium">{t("evals.whistle.pc.sensitivity")}</th>
                  <th className="min-w-[14rem] px-3 py-3 font-medium">{t("evals.whistle.pc.cause")}</th>
                </tr>
              </thead>
              <tbody>
                {pcDoubleWhistlePerPc.map((row) => (
                  <tr key={row.startSeconds} className="border-b border-border align-top last:border-b-0">
                    <th
                      className={`${perPcStartColumnClassName} py-2.5 text-left font-mono text-xs font-medium tabular-nums text-foreground`}
                    >
                      {row.startSeconds}
                    </th>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs text-foreground">{row.clubCode}</td>
                    <td className="px-3 py-2.5 font-mono text-xs tabular-nums text-foreground [overflow-wrap:anywhere]">
                      {row.nearestSingle}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs tabular-nums text-foreground [overflow-wrap:anywhere]">
                      {row.nearestPrimaryPair}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs tabular-nums text-foreground [overflow-wrap:anywhere]">
                      {row.nearestSensitivityPair}
                    </td>
                    <td className="px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">{t(row.causeKey)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.whistle.failure.title")}
          </SectionEyebrow>
          <ol className="space-y-5">
            {failureModeKeys.map((failure) => (
              <li key={failure.titleKey} className="min-w-0">
                <h3 className="mb-1 text-sm font-medium text-foreground">{t(failure.titleKey)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{t(failure.bodyKey)}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 min-w-0">
            <h3 className="mb-1 text-sm font-medium text-foreground">{t("evals.whistle.failure.pcf.title")}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{t("evals.whistle.failure.pcf.body")}</p>
          </div>
        </section>

        <section className="mb-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.method.title")}
          </SectionEyebrow>

          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{t("evals.whistle.method.preregistered")}</p>
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <HashRow label={t("evals.whistle.method.hash.hypothesis")} value={pcDoubleWhistleHashes.hypothesis} />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {t("evals.whistle.method.registeredAt")}
              </p>
              <p className="mt-1 font-mono text-xs tabular-nums text-foreground">
                {t("evals.whistle.method.registeredAtValue")}
              </p>
            </div>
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
          <div className="mb-8 grid gap-4 sm:grid-cols-2">
            <HashRow label={t("evals.whistle.method.hash.groundTruth")} value={pcDoubleWhistleHashes.groundTruth} />
            <HashRow label={t("evals.whistle.method.hash.detector")} value={pcDoubleWhistleHashes.detector} />
            <HashRow label={t("evals.detail.method.hash.scorer")} value={pcDoubleWhistleHashes.scorer} />
            <HashRow label={t("evals.whistle.method.hash.analysisWav")} value={pcDoubleWhistleHashes.analysisWav} />
            <HashRow label={t("evals.whistle.method.hash.sourceVideo")} value={pcDoubleWhistleHashes.sourceVideo} />
          </div>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.detail.method.results")}</h3>
          <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{t("evals.whistle.method.resultsBody")}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("evals.whistle.method.pcfNote")}</p>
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

        <section id="v2-exploratory" className="mb-12 border-t border-muted-foreground pt-12">
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.whistle.v2.title")}
          </SectionEyebrow>
          <div className="mb-6 border border-muted-foreground bg-card px-4 py-5 md:px-5">
            <p className="mb-3">
              <span className="inline-flex min-h-7 max-w-full items-center border border-muted-foreground px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
                {t("evals.whistle.v2.badge")}
              </span>
            </p>
            <p className="text-sm leading-relaxed text-foreground">
              <ItalicTerms text={t("evals.whistle.v2.caveat")} />
            </p>
          </div>
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.whistle.v2.intro")}
          </p>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.whistle.v2.hypothesis.title")}</h3>
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            <ItalicTerms text={t("evals.whistle.v2.hypothesis.body")} />
          </p>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.whistle.v2.buzzer.title")}</h3>
          <p className="mb-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.whistle.v2.buzzer.body")}
          </p>
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.whistle.v2.buzzer.gate")}
          </p>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.whistle.v2.spectrogram.title")}</h3>
          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            <ItalicTerms text={t("evals.whistle.v2.spectrogram.intro")} />
          </p>
          <div className="mb-10 grid gap-8">
            {pcDoubleWhistleV2Spectrograms.map((spectrogram) => (
              <figure key={spectrogram.id} className="min-w-0 border border-muted-foreground bg-card">
                <figcaption className="border-b border-border px-4 py-3">
                  <h4 className="text-sm font-medium text-foreground">{t(spectrogram.titleKey)}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {t(spectrogram.captionKey)}
                  </p>
                </figcaption>
                <div className="overflow-x-auto">
                  <img
                    src={spectrogram.src}
                    alt={t(spectrogram.altKey)}
                    width={spectrogram.width}
                    height={spectrogram.height}
                    className="h-auto w-full min-w-[64rem] md:min-w-0"
                  />
                </div>
                <p className="px-4 py-3">
                  <a
                    href={spectrogram.src}
                    target="_blank"
                    rel="noreferrer"
                    className={quietLinkClassName}
                  >
                    {t("evals.whistle.spectrogram.openFull")}
                  </a>
                </p>
              </figure>
            ))}
          </div>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.whistle.v2.comparison.title")}</h3>
          <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            <ItalicTerms text={t("evals.whistle.v2.comparison.caption")} />
          </p>
          <div className={`${tableScrollClassName} mb-4`}>
            <table className="w-max min-w-full border-collapse text-left md:w-full">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className={`${v2ComparisonSystemColumnClassName} font-medium`}>
                    {t("evals.whistle.v2.comparison.system")}
                  </th>
                  <th className="min-w-[12rem] px-2 py-3 font-medium">{t("evals.whistle.v2.comparison.settings")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.v2.comparison.predictions")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.v2.comparison.precision")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.v2.comparison.recall")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.v2.comparison.f1")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.v2.comparison.medianError")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.v2.comparison.runtime")}</th>
                  <th className="px-2 py-3 font-medium">{t("evals.whistle.v2.comparison.cost")}</th>
                </tr>
              </thead>
              <tbody>
                {pcDoubleWhistleV2Comparison.map((row) => (
                  <tr key={row.id} className="border-b border-border last:border-b-0">
                    <th
                      className={`${v2ComparisonSystemColumnClassName} py-2.5 text-left text-xs font-medium text-foreground`}
                    >
                      <span className="block [overflow-wrap:anywhere]">{t(row.systemKey)}</span>
                      {row.exploratory ? (
                        <span className="mt-1 block font-normal text-muted-foreground">
                          {t("evals.whistle.v2.badge")}
                        </span>
                      ) : null}
                    </th>
                    <td className="min-w-[12rem] px-2 py-2.5 text-xs leading-relaxed text-foreground [overflow-wrap:anywhere]">
                      {t(row.settingsKey)}
                    </td>
                    <td className={comparisonValueColumnClassName}>{row.predictions}</td>
                    <td className={comparisonValueColumnClassName}>{row.precision}</td>
                    <td className={comparisonValueColumnClassName}>{row.recall}</td>
                    <td className={comparisonValueColumnClassName}>{row.f1}</td>
                    <td className={comparisonValueColumnClassName}>{row.medianError}</td>
                    <td className={comparisonValueColumnClassName}>{row.runtime}</td>
                    <td className={comparisonValueColumnClassName}>{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mb-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.whistle.v2.comparison.toleranceNote")}
          </p>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.whistle.v2.pc.title")}</h3>
          <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            <ItalicTerms text={t("evals.whistle.v2.pc.caption")} />
          </p>
          <div className={`${tableScrollClassName} mb-8`}>
            <table className="w-max min-w-full border-collapse text-left md:w-full">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className={`${v2PerPcIndexColumnClassName} py-3 font-medium`}>{t("evals.whistle.v2.pc.index")}</th>
                  <th className="min-w-[6.5rem] px-3 py-3 font-medium">{t("evals.whistle.v2.pc.start")}</th>
                  <th className="px-3 py-3 font-medium">{t("evals.whistle.v2.pc.club")}</th>
                  <th className="px-3 py-3 font-medium">{t("evals.whistle.v2.pc.v1")}</th>
                  <th className="px-3 py-3 font-medium">{t("evals.whistle.v2.pc.v2")}</th>
                  <th className="min-w-[6.5rem] px-3 py-3 font-medium">{t("evals.whistle.v2.pc.w1")}</th>
                  <th className="min-w-[6.5rem] px-3 py-3 font-medium">{t("evals.whistle.v2.pc.w2")}</th>
                  <th className="min-w-[6.5rem] px-3 py-3 font-medium">{t("evals.whistle.v2.pc.w2Error")}</th>
                  <th className="min-w-[5.5rem] px-3 py-3 font-medium">{t("evals.whistle.v2.pc.gap")}</th>
                  <th className="min-w-[7rem] px-3 py-3 font-medium">{t("evals.whistle.v2.pc.pcf")}</th>
                  <th className="min-w-[8rem] px-3 py-3 font-medium">{t("evals.whistle.v2.pc.w1Pcf")}</th>
                  <th className="min-w-[16rem] px-3 py-3 font-medium">{t("evals.whistle.v2.pc.note")}</th>
                </tr>
              </thead>
              <tbody>
                {pcDoubleWhistleV2PerPc.map((row) => (
                  <tr key={row.startSeconds} className="border-b border-border align-top last:border-b-0">
                    <th
                      className={`${v2PerPcIndexColumnClassName} py-2.5 text-left font-mono text-xs font-medium tabular-nums text-foreground`}
                    >
                      {row.pcIndex}
                    </th>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.startSeconds}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs text-foreground">{row.clubCode}</td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-xs text-foreground">
                      {t(row.v1Result === "hit" ? "evals.whistle.v2.pc.hit" : "evals.whistle.v2.pc.miss")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-xs text-foreground">
                      {t(row.v2Result === "hit" ? "evals.whistle.v2.pc.hit" : "evals.whistle.v2.pc.miss")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.v2W1}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.v2W2}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.w2Error}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.gap}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.pcfStart}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-foreground">
                      {row.w1MinusPcf}
                    </td>
                    <td className="px-3 py-2.5 text-xs leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t(row.noteKey)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.whistle.v2.pcf.title")}</h3>
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("evals.whistle.v2.pcf.body")}
          </p>

          <h3 className="mb-2 text-sm font-medium text-foreground">{t("evals.whistle.v2.limits.title")}</h3>
          <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
            {v2LimitKeys.map((limitKey) => (
              <li key={limitKey}>{t(limitKey)}</li>
            ))}
          </ul>
        </section>

        <section>
          <SectionEyebrow as="h2" className="mb-4">
            {t("evals.detail.artifacts.title")}
          </SectionEyebrow>
          <ul className="space-y-1">
            {pcDoubleWhistleArtifacts.map((artifact) => (
              <li key={artifact.fileName}>
                <a href={artifact.href} download className={quietLinkClassName}>
                  {t(artifact.labelKey)}
                </a>
              </li>
            ))}
          </ul>
          <h3 className="mb-2 mt-8 text-sm font-medium text-foreground">{t("evals.whistle.v2.artifacts.heading")}</h3>
          <ul className="space-y-1">
            {pcDoubleWhistleV2Artifacts.map((artifact) => (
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

export default PcDoubleWhistleAudioEval;
