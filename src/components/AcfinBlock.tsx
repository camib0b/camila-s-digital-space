import { useLanguage } from "@/contexts/LanguageContext";

const AcfinBlock = () => {
  const { t } = useLanguage();

  return (
    <section id="acfin" className="border-t border-border py-16 md:py-20">
      <div className="container px-6 md:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xl font-medium leading-[1.2] tracking-tight text-foreground md:text-2xl">
            {t("home.acfin.title")}
          </h2>
          <p className="mt-3 text-sm tabular-nums text-muted-foreground">{t("experience.acfin.period")}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground">{t("home.acfin.body")}</p>
        </div>
      </div>
    </section>
  );
};

export default AcfinBlock;
