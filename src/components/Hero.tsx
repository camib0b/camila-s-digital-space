import { Link } from "react-router-dom";
import HomeShot from "@/components/HomeShot";
import LanguageToggle from "@/components/LanguageToggle";
import ThemeToggle from "@/components/ThemeToggle";
import { CONTACT_EMAIL } from "@/content/contact";
import { HOME_CV_HREF, HOME_HERO_ARTIFACT } from "@/content/home";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative">
      <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
        <ThemeToggle />
        <LanguageToggle />
      </div>

      <div className="container px-6 pt-24 pb-16 md:px-8 md:pt-28 md:pb-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          <div className="min-w-0">
            <h1 className="animate-fade-up">camila escudero</h1>
            <p className="mt-5 max-w-xl animate-fade-up-delay-1 text-lg leading-relaxed text-foreground">
              {t("hero.lead")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up-delay-2">
              <a href={`mailto:${CONTACT_EMAIL}`} className="button-primary min-h-11 cursor-pointer">
                {t("hero.contact")}
              </a>
              <Link to={HOME_CV_HREF} className="button-secondary min-h-11 cursor-pointer">
                {t("hero.cv")}
              </Link>
            </div>
            <p className="mt-5 max-w-xl animate-fade-up-delay-3 text-base leading-relaxed text-muted-foreground">
              {t("hero.cta.lookout")}
            </p>
          </div>

          <div className="min-w-0 animate-fade-up-delay-2">
            <HomeShot shot={HOME_HERO_ARTIFACT} priority />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
