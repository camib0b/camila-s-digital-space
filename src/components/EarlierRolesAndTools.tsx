import DestinationHintLink from "@/components/DestinationHintLink";
import { homeEarlierRoleIds, homeSmallTools, type HomeEarlierRoleId } from "@/content/home";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n/types";

const earlierRoleCopy: Record<
  HomeEarlierRoleId,
  {
    titleKey: TranslationKey;
    companyKey: TranslationKey;
    periodKey: TranslationKey;
    descriptionKey: TranslationKey;
  }
> = {
  finapsys: {
    titleKey: "experience.finapsys.title",
    companyKey: "experience.finapsys.company",
    periodKey: "experience.finapsys.period",
    descriptionKey: "experience.finapsys.description",
  },
  a3: {
    titleKey: "experience.a3.title",
    companyKey: "experience.a3.company",
    periodKey: "experience.a3.period",
    descriptionKey: "experience.a3.description",
  },
  visionary: {
    titleKey: "experience.visionary.title",
    companyKey: "experience.visionary.company",
    periodKey: "experience.visionary.period",
    descriptionKey: "experience.visionary.description",
  },
};

const EarlierRolesAndTools = () => {
  const { t } = useLanguage();

  return (
    <>
      <section id="earlier-roles" className="border-t border-border py-16 md:py-20">
        <div className="container px-6 md:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-xl font-medium leading-[1.2] tracking-tight text-foreground md:text-2xl">
              {t("home.earlier.label")}
            </h2>
            <ul className="mt-6 space-y-4">
              {homeEarlierRoleIds.map((roleId) => {
                const copy = earlierRoleCopy[roleId];
                return (
                  <li key={roleId} className="min-w-0">
                    <p className="text-base leading-relaxed text-foreground">
                      <span className="font-medium">{t(copy.companyKey)}</span>
                      {" · "}
                      {t(copy.titleKey)}
                      {" · "}
                      <span className="tabular-nums text-muted-foreground">{t(copy.periodKey)}</span>
                    </p>
                    <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                      {t(copy.descriptionKey)}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section id="small-tools" className="border-t border-border py-16 md:py-20">
        <div className="container px-6 md:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-xl font-medium leading-[1.2] tracking-tight text-foreground md:text-2xl">
              {t("personalProjects.smallTools.label")}
            </h2>
            <ul className="mt-6 space-y-4">
              {homeSmallTools.map((tool) => (
                <li key={tool.id} className="min-w-0">
                  <DestinationHintLink
                    title={t(tool.titleKey)}
                    destination={t(tool.destinationKey)}
                    target={tool.link}
                  />
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">{t(tool.descriptionKey)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default EarlierRolesAndTools;
