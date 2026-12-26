import { FormEvent, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/** Existing AVA contact backend. Payload stays compatible with site-worker. */
const CONTACT_ENDPOINT = "/api/ava-interest";
const FIELD_CHARACTER_LIMIT = 200;
const MESSAGE_CHARACTER_LIMIT = 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactFormStatus = "idle" | "submitting" | "success" | "error";

const AvaInterestForm = () => {
  const { language, t } = useLanguage();
  const [status, setStatus] = useState<ContactFormStatus>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const honeypot = String(formData.get("company_website") ?? "");
    const fieldsFit =
      name.length > 0 &&
      name.length <= FIELD_CHARACTER_LIMIT &&
      email.length <= FIELD_CHARACTER_LIMIT &&
      message.length > 0 &&
      message.length <= MESSAGE_CHARACTER_LIMIT &&
      EMAIL_PATTERN.test(email);

    if (!fieldsFit) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          org: name,
          message,
          lang: language,
          company_website: honeypot,
        }),
      });
      const payload = (await response.json()) as { ok?: boolean };
      setStatus(response.ok && payload.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <p className="ava-interest-status" role="status">
        {t("ava.interest.success")}
      </p>
    );
  }

  return (
    <form className="ava-interest" onSubmit={handleSubmit} noValidate>
      <div className="ava-honeypot" aria-hidden="true">
        <label>
          Company website
          <input name="company_website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label htmlFor="ava-contact-name">
        {t("ava.interest.name")}
        <input
          id="ava-contact-name"
          name="name"
          type="text"
          autoComplete="organization"
          maxLength={FIELD_CHARACTER_LIMIT}
          required
        />
      </label>
      <label htmlFor="ava-contact-email">
        {t("ava.interest.email")}
        <input
          id="ava-contact-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          maxLength={FIELD_CHARACTER_LIMIT}
          required
        />
      </label>
      <label htmlFor="ava-contact-message">
        {t("ava.interest.message")}
        <textarea
          id="ava-contact-message"
          name="message"
          rows={5}
          maxLength={MESSAGE_CHARACTER_LIMIT}
          required
        />
      </label>
      {status === "error" ? (
        <p className="ava-interest-status is-error" role="alert">
          {t("ava.interest.error")}
        </p>
      ) : null}
      <button className="ava-cta" type="submit" disabled={status === "submitting"}>
        {t("ava.interest.submit")}
      </button>
    </form>
  );
};

export default AvaInterestForm;
