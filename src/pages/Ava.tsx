import { useEffect } from "react";
import { Link } from "react-router-dom";
import AvaFooter from "@/components/ava/AvaFooter";
import AvaInterestForm from "@/components/ava/AvaInterestForm";
import AvaPricing from "@/components/ava/AvaPricing";
import AvaVoiceAssistant from "@/components/ava/AvaVoiceAssistant";
import AvaShot from "@/components/ava/AvaShot";
import AvaStage from "@/components/ava/AvaStage";
import AvaTagKeyboard from "@/components/ava/AvaTagKeyboard";
import { renderWithCarpetaLinks } from "@/components/ava/avaCarpetaLink";
import { AVA_RELEASE, resolveAvaMacosDownloadUrl } from "@/components/ava/avaRelease";
import LanguageToggle from "@/components/LanguageToggle";
import { AVA_INTEREST_EMAIL } from "@/content/ava";
import { AVA_EXPORTED_CLIP, AVA_PRESENTATION_SHOT, AVA_TAGGING_SHOT, resolveAvaModeMedia } from "@/content/avaModes";
import { useLanguage } from "@/contexts/LanguageContext";
import "@/components/ava/ava.css";
import "@/components/ava/ava-motion.css";

function setMetaDescription(content: string): string | null {
  const meta = document.querySelector('meta[name="description"]');
  if (!(meta instanceof HTMLMetaElement)) {
    return null;
  }

  const previous = meta.content;
  meta.content = content;
  return previous;
}

const Ava = () => {
  const { t } = useLanguage();
  const downloadUrl = resolveAvaMacosDownloadUrl(import.meta.env.VITE_AVA_DMG_URL);
  const downloadInstallCopy = t("ava.download.install");

  useEffect(() => {
    const previousTitle = document.title;
    const previousBackground = document.body.style.backgroundColor;
    const previousDescription = setMetaDescription(t("ava.document.description"));
    document.title = t("ava.document.title");
    document.body.style.backgroundColor = "#070708";

    return () => {
      document.title = previousTitle;
      document.body.style.backgroundColor = previousBackground;
      if (previousDescription !== null) {
        setMetaDescription(previousDescription);
      }
    };
  }, [t]);

  return (
    <div className="ava-root">
      <header className="ava-chrome">
        <div className="ava-chrome-brand">
          <Link to="/" className="ava-site-link">
            {t("ava.nav.home")}
          </Link>
          <span className="ava-wordmark">AVA</span>
        </div>
        <nav className="ava-chrome-nav" aria-label={t("ava.nav.page")}>
          <a className="ava-chrome-link" href="#como-funciona">
            {t("ava.cta.how")}
          </a>
          <a className="ava-chrome-link" href="#ava-pricing">
            {t("ava.cta.pricing")}
          </a>
          <a className="ava-chrome-link" href="#ava-contact">
            {t("ava.cta.contact")}
          </a>
        </nav>
        <div className="ava-chrome-end">
          <LanguageToggle />
          <a
            className="ava-cta ava-cta--compact"
            href={downloadUrl}
            download={AVA_RELEASE.filename}
          >
            {t("ava.cta.downloadCompact")}
          </a>
        </div>
      </header>

      <main>
        <section className="ava-hero">
          <div className="ava-hero-copy">
            <h1>{t("ava.hero.tagline")}</h1>
            <p className="ava-lede">{t("ava.headline")}</p>
            <p className="ava-proof">{t("ava.hero.proof")}</p>
            <div className="ava-download">
              <div className="ava-hero-ctas">
                <a
                  className="ava-cta"
                  href={downloadUrl}
                  download={AVA_RELEASE.filename}
                  aria-describedby="ava-macos-download-meta"
                >
                  {t("ava.cta.trial")}
                </a>
                <a className="ava-cta ava-cta--secondary" href="#ava-contact">
                  {t("ava.cta.clubQuote")}
                </a>
              </div>
              <div className="ava-download-meta" id="ava-macos-download-meta">
                {downloadInstallCopy ? <p>{downloadInstallCopy}</p> : null}
                <p>
                  {t("ava.download.windows")}{" "}
                  <a className="ava-inline-link" href="#ava-contact">
                    {t("ava.download.windowsLink")}
                  </a>
                </p>
              </div>
              <div className="ava-actions">
                <a className="ava-text-link" href="#como-funciona">
                  {t("ava.cta.howJump")}
                </a>
                <a className="ava-text-link" href="#ava-pricing">
                  {t("ava.cta.pricing")}
                </a>
              </div>
            </div>
          </div>
          <AvaStage caption={t("ava.stage.caption")} />
        </section>

        <section className="ava-section" id="como-funciona">
          <div className="ava-shell">
            <div className="ava-section-head">
              <h2>{t("ava.how.headline")}</h2>
            </div>

            <article className="ava-beat">
              <div className="ava-beat-copy">
                <h3>{t("ava.beat.merge.title")}</h3>
                <p>{t("ava.beat.merge.body")}</p>
              </div>
            </article>

            <article className="ava-beat">
              <div className="ava-beat-copy">
                <h3>{t("ava.beat.tag.title")}</h3>
                <p>{t("ava.beat.tag.body")}</p>
              </div>
              <AvaShot media={resolveAvaModeMedia(AVA_TAGGING_SHOT)} />
              <AvaTagKeyboard />
            </article>

            <article className="ava-beat">
              <div className="ava-beat-copy">
                <h3>{t("ava.beat.present.title")}</h3>
                <p>{renderWithCarpetaLinks(t("ava.beat.present.body"))}</p>
              </div>
              <AvaShot media={resolveAvaModeMedia(AVA_PRESENTATION_SHOT)} />
              <AvaShot media={resolveAvaModeMedia(AVA_EXPORTED_CLIP)} />
            </article>

            <article className="ava-beat" id="ava-share">
              <div className="ava-beat-copy">
                <h3>{t("ava.beat.share.title")}</h3>
                <p>{renderWithCarpetaLinks(t("ava.beat.share.body"))}</p>
              </div>
            </article>

            <details className="ava-tech">
              <summary>{t("ava.tech.summary")}</summary>
              <ul>
                <li>{t("ava.tech.copy")}</li>
                <li>{t("ava.tech.formats")}</li>
                <li>{t("ava.tech.export")}</li>
                <li>{t("ava.tech.platform")}</li>
              </ul>
            </details>
          </div>
        </section>

        <section className="ava-section" id="ava-trust">
          <div className="ava-shell ava-origin">
            <h2>{t("ava.origin.headline")}</h2>
            <p className="ava-origin-body">{renderWithCarpetaLinks(t("ava.origin.body"))}</p>
            <ul className="ava-trust-list">
              <li>{t("ava.trust.xml")}</li>
              <li>{t("ava.trust.engineering")}</li>
            </ul>
          </div>
        </section>

        <AvaPricing />

        <section className="ava-section" id="ava-trial">
          <div className="ava-shell">
            <div className="ava-section-head">
              <h2>{t("ava.trial.headline")}</h2>
              <p className="ava-section-body">{renderWithCarpetaLinks(t("ava.trial.body"))}</p>
            </div>
            <ul className="ava-trial-list">
              <li>{t("ava.trial.noCard")}</li>
              <li>{renderWithCarpetaLinks(t("ava.trial.uploads"))}</li>
              <li>{t("ava.trial.pause")}</li>
              <li>{t("ava.trial.keep")}</li>
              <li>{t("ava.trial.reactivate")}</li>
            </ul>
            <a
              className="ava-cta"
              href={downloadUrl}
              download={AVA_RELEASE.filename}
            >
              {t("ava.cta.trial")}
            </a>
          </div>
        </section>

        <section className="ava-section ava-contact" id="ava-contact">
          <span id="ava-interest" className="ava-hash-alias" />
          <div className="ava-shell ava-contact-panel">
            <h2>{t("ava.contact.headline")}</h2>
            <p className="ava-section-body">{t("ava.contact.body")}</p>
            <div className="ava-contact-layout">
              <div className="ava-contact-write">
                <a className="ava-access-mail" href={`mailto:${AVA_INTEREST_EMAIL}`}>
                  {AVA_INTEREST_EMAIL}
                </a>
                <AvaInterestForm />
              </div>
              <AvaVoiceAssistant />
            </div>
          </div>
        </section>
      </main>

      <AvaFooter />
    </div>
  );
};

export default Ava;
