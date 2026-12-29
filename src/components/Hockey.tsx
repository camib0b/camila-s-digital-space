import { Link } from "react-router-dom";
import DestinationHintLink from "@/components/DestinationHintLink";
import { HOME_HOCKEY_CV_HREF, homeHockeyFacts } from "@/content/home";
import { useLanguage } from "@/contexts/LanguageContext";

const Hockey = () => {
  const { t } = useLanguage();

  return (
    <section id="hockey" className="border-t border-border py-16 md:py-20">
      <div className="container px-6 md:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xl font-medium leading-[1.2] tracking-tight text-foreground md:text-2xl">
            {t("hockey.label")}
          </h2>
          <ul className="mt-6 space-y-4">
            {homeHockeyFacts.map((fact) => (
              <li key={fact.id} className="min-w-0 text-base leading-relaxed text-foreground">
                {fact.href !== undefined && fact.destinationKey !== undefined ? (
                  <DestinationHintLink
                    title={t(fact.textKey)}
                    destination={t(fact.destinationKey)}
                    target={{ kind: "external", url: fact.href }}
                  />
                ) : (
                  t(fact.textKey)
                )}
              </li>
            ))}
          </ul>
          <Link
            to={HOME_HOCKEY_CV_HREF}
            className="mt-6 inline-flex min-h-11 cursor-pointer items-center font-medium text-foreground link-underline focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {t("hockey.coachingCv")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hockey;
