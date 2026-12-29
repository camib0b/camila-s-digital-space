import { Link } from "react-router-dom";
import { HOME_EVALS_HREF } from "@/content/home";
import { useLanguage } from "@/contexts/LanguageContext";

const EvalsBridge = () => {
  const { t } = useLanguage();

  return (
    <section id="evals" className="border-t border-border py-16 md:py-20">
      <div className="container px-6 md:px-8">
        <p className="mx-auto flex max-w-5xl flex-wrap items-baseline gap-x-3 gap-y-1 text-base font-normal leading-relaxed text-foreground">
          <span>{t("home.evals.line")}</span>
          <Link
            to={HOME_EVALS_HREF}
            className="inline-flex min-h-11 cursor-pointer items-center text-foreground link-underline focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {t("home.evals.link")}
          </Link>
        </p>
      </div>
    </section>
  );
};

export default EvalsBridge;
