import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import PatternedBackground from "@/components/PatternedBackground";
import SectionEyebrow from "@/components/SectionEyebrow";
import { AVA_PRODUCT_PATH, evalSuitePath, evalSuites } from "@/content/evals";
import { useLanguage } from "@/contexts/LanguageContext";

const headerClassName = "container mx-auto flex h-12 max-w-5xl items-center justify-between px-6 md:px-8";

const quietLinkClassName =
  "inline-flex min-h-11 cursor-pointer items-center text-sm text-muted-foreground link-underline hover:text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring";

const suiteLinkClassName =
  "block min-w-0 cursor-pointer border border-muted-foreground bg-card px-4 py-5 text-left transition-colors duration-hover ease-hover hover:border-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring md:px-5";

/** Public route: `/evals` — model evals used as ship/no-ship gates for AVA. */
const Evals = () => {
  const { t } = useLanguage();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = t("evals.document.title");
    return () => {
      document.title = previousTitle;
    };
  }, [t]);

  return (
    <main className="relative min-h-screen bg-background">
      <PatternedBackground />
      <PageHeader backLabel={t("evals.back.home")} containerClassName={headerClassName} />
      <div className="container relative z-10 mx-auto max-w-5xl px-6 py-16 md:px-8">
        <SectionEyebrow className="mb-2">{t("evals.eyebrow")}</SectionEyebrow>
        <h1 className="mb-3 text-2xl font-medium tracking-tight">{t("evals.title")}</h1>
        <p className="mb-4 max-w-2xl text-sm leading-6 text-muted-foreground">{t("evals.subtitle")}</p>
        <p className="mb-10">
          <Link to={AVA_PRODUCT_PATH} className={quietLinkClassName}>
            {t("evals.productContext")}
          </Link>
        </p>

        <ul className="space-y-4">
          {evalSuites.map((suite) => (
            <li key={suite.slug} className="min-w-0">
              <Link to={evalSuitePath(suite.slug)} className={suiteLinkClassName}>
                <div className="mb-3 flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <h2 className="min-w-0 text-base font-medium text-foreground">{t(suite.titleKey)}</h2>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                    {t(suite.dateKey)}
                  </span>
                </div>
                <p className="mb-4">
                  <span className="inline-flex min-h-7 items-center border border-muted-foreground px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
                    {t(suite.verdictKey)}
                  </span>
                </p>
                <dl className="grid min-w-0 gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                  <div className="min-w-0">
                    <dt className="sr-only">{t("evals.suite.sampleSize")}</dt>
                    <dd className="tabular-nums">{t("evals.suite.sampleSize")}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="sr-only">{t("evals.suite.teamAccuracy")}</dt>
                    <dd className="tabular-nums">{t("evals.suite.teamAccuracy")}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="sr-only">{t("evals.suite.medianLatency")}</dt>
                    <dd className="tabular-nums">{t("evals.suite.medianLatency")}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="sr-only">{t("evals.suite.runCost")}</dt>
                    <dd className="break-words tabular-nums">{t("evals.suite.runCost")}</dd>
                  </div>
                </dl>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default Evals;
