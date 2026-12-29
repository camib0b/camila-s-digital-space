import { Link } from "react-router-dom";
import HomeShot from "@/components/HomeShot";
import PublishingPipelineDiagram from "@/components/PublishingPipelineDiagram";
import { HOME_CARPETA_HREF, HOME_CASE_STUDY_SHOTS } from "@/content/home";
import { useLanguage } from "@/contexts/LanguageContext";

const CaseStudy = () => {
  const { t } = useLanguage();
  const timingLine = t("home.caseStudy.timing");

  return (
    <section id="case-study" className="border-t border-border py-16 md:py-20">
      <div className="container px-6 md:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xl font-medium leading-[1.2] tracking-tight text-foreground md:text-2xl">
            {t("home.caseStudy.title")}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground">
            {t("home.caseStudy.body")}
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {t("home.caseStudy.published")}
          </p>
          {timingLine ? (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{timingLine}</p>
          ) : null}

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {HOME_CASE_STUDY_SHOTS.map((shot) => (
              <HomeShot key={shot.id} shot={shot} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <Link
              to="/ava"
              className="inline-flex min-h-11 cursor-pointer items-center text-foreground link-underline focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {t("home.caseStudy.avaLink")}
            </Link>
            <a
              href={HOME_CARPETA_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 cursor-pointer items-center text-foreground link-underline focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {t("home.caseStudy.carpetaLink")}
            </a>
          </div>

          <PublishingPipelineDiagram />
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
