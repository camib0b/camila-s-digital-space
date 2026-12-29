import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "@/content/contact";
import { HOME_EVALS_HREF, HOME_GROWTH_CV_HREF } from "@/content/home";
import { SOCIAL_LINKS } from "@/content/social";
import { useLanguage } from "@/contexts/LanguageContext";

const contactLinkClassName =
  "inline-flex min-h-11 cursor-pointer items-center text-foreground link-underline focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring";

const HomeContact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="border-t border-border py-16 md:py-20">
      <div className="container px-6 md:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xl font-medium leading-[1.2] tracking-tight text-foreground md:text-2xl">
            {t("contact.label")}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground">{t("home.contact.line")}</p>
          <p className="mt-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className={contactLinkClassName}>
              {CONTACT_EMAIL}
            </a>
          </p>
          <nav aria-label={t("contact.label")} className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            <Link to={HOME_GROWTH_CV_HREF} className={contactLinkClassName}>
              {t("home.contact.cv")}
            </Link>
            <Link to={HOME_EVALS_HREF} className={contactLinkClassName}>
              {t("footer.evals")}
            </Link>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className={contactLinkClassName}
            >
              GitHub
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={contactLinkClassName}
            >
              LinkedIn
            </a>
          </nav>
          <div id="home-chatbot" className="mt-10 min-h-[4.5rem]" />
        </div>
      </div>
    </section>
  );
};

export default HomeContact;
