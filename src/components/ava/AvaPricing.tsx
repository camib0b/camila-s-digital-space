import { useState } from "react";
import { renderWithCarpetaLinks } from "@/components/ava/avaCarpetaLink";
import {
  AVA_BILLING_CADENCES,
  AVA_CLUB_PATHS,
  AVA_DEFAULT_BILLING_CADENCE,
  AVA_INDIVIDUAL_PRICES,
  type AvaBillingCadence,
  type AvaClubPathId,
} from "@/content/avaPricing";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/i18n/types";

const CADENCE_LABEL_KEYS: Record<AvaBillingCadence, TranslationKey> = {
  monthly: "ava.pricing.cadence.monthly",
  semester: "ava.pricing.cadence.semester",
  annual: "ava.pricing.cadence.annual",
};

const CADENCE_SUFFIX_KEYS: Record<AvaBillingCadence, TranslationKey> = {
  monthly: "ava.pricing.suffix.monthly",
  semester: "ava.pricing.suffix.semester",
  annual: "ava.pricing.suffix.annual",
};

const CLUB_PATH_NAME_KEYS: Record<AvaClubPathId, TranslationKey> = {
  base: "ava.pricing.club.base.name",
  unlimited: "ava.pricing.club.unlimited.name",
};

const CLUB_PATH_BODY_KEYS: Record<AvaClubPathId, TranslationKey> = {
  base: "ava.pricing.club.base.body",
  unlimited: "ava.pricing.club.unlimited.body",
};

function clubCadenceForDisplay(cadence: AvaBillingCadence): Exclude<AvaBillingCadence, "monthly"> {
  return cadence === "semester" ? "semester" : "annual";
}

const AvaPricing = () => {
  const { t } = useLanguage();
  const [cadence, setCadence] = useState<AvaBillingCadence>(AVA_DEFAULT_BILLING_CADENCE);
  const clubCadence = clubCadenceForDisplay(cadence);

  return (
    <section className="ava-section" id="ava-pricing">
      <div className="ava-shell">
        <div className="ava-section-head">
          <h2>{t("ava.pricing.headline")}</h2>
          <p className="ava-section-body">{t("ava.pricing.lede")}</p>
        </div>

        <div className="ava-cadence" role="group" aria-label={t("ava.pricing.cadence.label")}>
          {AVA_BILLING_CADENCES.map((option) => {
            const isSelected = cadence === option;
            return (
              <button
                key={option}
                type="button"
                className="ava-cadence-option"
                aria-pressed={isSelected}
                onClick={() => setCadence(option)}
              >
                {t(CADENCE_LABEL_KEYS[option])}
              </button>
            );
          })}
        </div>

        <div className="ava-pricing-grid">
          <article className="ava-price-card">
            <h3>{t("ava.pricing.desktop.name")}</h3>
            <p className="ava-price-card-body">{t("ava.pricing.desktop.body")}</p>
            <p className="ava-price">
              <span className="ava-price-amount">{AVA_INDIVIDUAL_PRICES.desktop[cadence]}</span>
              <span className="ava-price-suffix">{t(CADENCE_SUFFIX_KEYS[cadence])}</span>
            </p>
            <ul className="ava-price-breakdown">
              {AVA_BILLING_CADENCES.filter((option) => option !== cadence).map((option) => (
                <li key={option}>
                  {AVA_INDIVIDUAL_PRICES.desktop[option]} {t(CADENCE_SUFFIX_KEYS[option])}
                </li>
              ))}
            </ul>
          </article>

          <article className="ava-price-card">
            <h3>{t("ava.pricing.pro.name")}</h3>
            <p className="ava-price-card-body">{renderWithCarpetaLinks(t("ava.pricing.pro.body"))}</p>
            <p className="ava-price">
              <span className="ava-price-amount">{AVA_INDIVIDUAL_PRICES.pro[cadence]}</span>
              <span className="ava-price-suffix">{t(CADENCE_SUFFIX_KEYS[cadence])}</span>
            </p>
            <ul className="ava-price-breakdown">
              {AVA_BILLING_CADENCES.filter((option) => option !== cadence).map((option) => (
                <li key={option}>
                  {AVA_INDIVIDUAL_PRICES.pro[option]} {t(CADENCE_SUFFIX_KEYS[option])}
                </li>
              ))}
            </ul>
          </article>

          <article className="ava-price-card ava-price-card--club">
            <h3>{t("ava.pricing.club.name")}</h3>
            <p className="ava-price-card-body">{renderWithCarpetaLinks(t("ava.pricing.club.body"))}</p>
            {cadence === "monthly" ? (
              <p className="ava-price-note">{t("ava.pricing.club.monthlyNote")}</p>
            ) : null}
            <div className="ava-club-paths">
              {AVA_CLUB_PATHS.map((path) => (
                <div key={path.id} className="ava-club-path">
                  <h4>{t(CLUB_PATH_NAME_KEYS[path.id])}</h4>
                  <p>{renderWithCarpetaLinks(t(CLUB_PATH_BODY_KEYS[path.id]))}</p>
                  <p className="ava-price">
                    <span className="ava-price-amount">{path[clubCadence]}</span>
                    <span className="ava-price-suffix">{t(CADENCE_SUFFIX_KEYS[clubCadence])}</span>
                  </p>
                  <p className="ava-price-alt">
                    {clubCadence === "annual"
                      ? `${t("ava.pricing.club.semesterPilot")} ${path.semester} ${t("ava.pricing.suffix.semester")}`
                      : `${path.annual} ${t("ava.pricing.suffix.annual")}`}
                  </p>
                </div>
              ))}
            </div>
            <a className="ava-cta" href="#ava-contact">
              {t("ava.pricing.club.cta")}
            </a>
          </article>
        </div>

        <p className="ava-pricing-founder">{t("ava.pricing.founder")}</p>
      </div>
    </section>
  );
};

export default AvaPricing;
