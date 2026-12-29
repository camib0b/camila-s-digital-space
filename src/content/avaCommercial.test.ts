import { describe, expect, it } from "vitest";
import {
  AVA_CLUB_PATHS,
  AVA_DEFAULT_BILLING_CADENCE,
  AVA_INDIVIDUAL_PRICES,
} from "@/content/avaPricing";
import { AVA_RELEASE } from "@/components/ava/avaRelease";
import en from "@/i18n/en";
import es from "@/i18n/es";

const avaKeys = Object.keys(en).filter((key) => key.startsWith("ava."));

describe("AVA commercial landing copy", () => {
  it("keeps the Spanish hero and keyboard lines from the coach rewrite", () => {
    expect(es["ava.hero.tagline"]).toBe("De la torre a la charla.");
    expect(es["ava.headline"]).toBe("Un programa para cortar, analizar y presentar.");
    expect(es["ava.events.keyboardCaption"]).toBe(
      "El teclado ya habla hockey. Plantillas predefinidas y customizables.",
    );
    expect(es["ava.origin.headline"]).toBe("Hecho desde la cancha");
  });

  it("publishes the same AVA keys in English and Spanish", () => {
    for (const key of avaKeys) {
      expect(es[key as keyof typeof es], key).toEqual(expect.any(String));
      expect(en[key as keyof typeof en], key).toEqual(expect.any(String));
    }
    expect(Object.keys(es).filter((key) => key.startsWith("ava.")).sort()).toEqual(avaKeys.sort());
  });

  it("adds the proof line, trial CTA, and club quote CTA in both languages", () => {
    expect(es["ava.hero.proof"]).toBe("23 partidos y 175 clips para 2 equipos desde abril de 2026.");
    expect(en["ava.hero.proof"]).toBe("23 matches and 175 clips for 2 teams since April 2026.");
    expect(es["ava.cta.trial"]).toBe("Prueba AVA Pro gratis 14 días");
    expect(en["ava.cta.trial"]).toBe("Try AVA Pro free for 14 days");
    expect(es["ava.cta.clubQuote"]).toBe("Cotizar pack anual para tu club");
    expect(en["ava.cta.clubQuote"]).toBe("Request an annual club pack");
  });

  it("adds squad sharing, XML lock-in, and C++ trust copy", () => {
    expect(es["ava.beat.share.title"]).toBe("Comparte con todo el plantel");
    expect(es["ava.beat.share.body"]).toContain("carpeta.cl");
    expect(es["ava.beat.share.body"]).toContain("marzo 2027");
    expect(en["ava.beat.share.body"]).toContain("March 2027");
    expect(es["ava.trust.xml"]).toMatch(/XML/);
    expect(es["ava.trust.xml"]).toMatch(/lock-in/i);
    expect(en["ava.trust.xml"]).toMatch(/no lock-in/i);
    expect(es["ava.trust.engineering"]).toMatch(/C\+\+/);
    expect(en["ava.trust.engineering"]).toMatch(/C\+\+/);
    expect(es["ava.tech.export"]).toMatch(/Importa y exporta XML/);
    expect(en["ava.tech.export"]).toMatch(/Imports and exports XML/);
  });

  it("lists Chile CLP prices, two Club paths, and the founding-season note", () => {
    expect(AVA_DEFAULT_BILLING_CADENCE).toBe("annual");
    expect(AVA_INDIVIDUAL_PRICES.desktop).toEqual({
      monthly: "$9.990",
      semester: "$54.990",
      annual: "$99.990",
    });
    expect(AVA_INDIVIDUAL_PRICES.pro).toEqual({
      monthly: "$19.990",
      semester: "$99.990",
      annual: "$179.990",
    });
    expect(AVA_CLUB_PATHS).toEqual([
      { id: "base", annual: "$499.990", semester: "$289.990" },
      { id: "unlimited", annual: "$699.990", semester: "$399.990" },
    ]);
    expect(es["ava.pricing.club.base.name"]).toBe("Club Base");
    expect(es["ava.pricing.club.unlimited.name"]).toBe("Club Ilimitado");
    expect(en["ava.pricing.club.unlimited.name"]).toBe("Club Unlimited");
    expect(es["ava.pricing.founder"]).toContain("20%");
    expect(en["ava.pricing.founder"]).toContain("20%");
    expect(es["ava.pricing.club.cta"]).toContain("2027");
  });

  it("uses plain coaching language in the pricing section", () => {
    expect(es["ava.pricing.desktop.body"]).toContain("etiquetado con teclas de hockey");
    expect(es["ava.pricing.desktop.body"]).toContain("dibujo y presentación sobre el video");
    expect(es["ava.pricing.club.body"]).toContain("biblioteca compartida del club en carpeta.cl");
    expect(es["ava.pricing.club.base.body"]).toContain(
      "biblioteca compartida del club en carpeta.cl",
    );
    expect(es["ava.pricing.club.unlimited.body"]).toContain(
      "una sola biblioteca en carpeta.cl",
    );
    expect(en["ava.pricing.desktop.body"]).toContain("hockey-key tagging");
    expect(en["ava.pricing.desktop.body"]).toContain("drawing and presenting over video");
    expect(en["ava.pricing.club.body"]).toContain("shared club library on carpeta.cl");
    expect(en["ava.pricing.club.base.body"]).toContain("shared club library on carpeta.cl");
    expect(en["ava.pricing.club.unlimited.body"]).toContain(
      "shared club library on carpeta.cl",
    );

    const pricingCopy = [
      ...Object.entries(es),
      ...Object.entries(en),
    ]
      .filter(([key]) => key.startsWith("ava.pricing."))
      .map(([, value]) => value)
      .join("\n");

    expect(pricingCopy).not.toMatch(/nativo/i);
    expect(pricingCopy).not.toMatch(/telestraci[oó]n/i);
    expect(pricingCopy).not.toMatch(/telestration/i);
    expect(pricingCopy).not.toMatch(/\bhub\b/i);
    expect(pricingCopy).not.toMatch(/\bnative\b/i);
  });

  it("explains the 14-day AVA Pro trial and the Windows 2027 waitlist", () => {
    expect(es["ava.trial.noCard"]).toContain("sin tarjeta de crédito");
    expect(es["ava.trial.uploads"]).toContain("carpeta.cl");
    expect(es["ava.trial.pause"]).toContain("día 14");
    expect(es["ava.trial.keep"]).toContain("30 días");
    expect(es["ava.trial.reactivate"]).toContain("al instante");
    expect(en["ava.trial.noCard"]).toMatch(/no credit card/i);
    expect(es["ava.download.windows"]).toBe(
      "Disponible hoy en macOS · Windows en camino para Temporada 2027.",
    );
    expect(en["ava.download.windows"]).toBe(
      "Available today on macOS · Windows coming for the 2027 season.",
    );
    expect(AVA_RELEASE.url).toBe(
      "https://downloads.camilaescudero.cl/macos/arm64/AVA-0.1.1-arm64.dmg?build=2",
    );
  });
});
