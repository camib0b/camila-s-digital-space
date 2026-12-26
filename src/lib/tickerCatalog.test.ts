import { describe, expect, it } from "vitest";
import { companyDisplayName, normalizeCompanyDisplayName } from "./tickerCatalog";

describe("normalizeCompanyDisplayName", () => {
  it("drops the comma and trailing period on corporate suffixes", () => {
    expect(normalizeCompanyDisplayName("Cloudflare, Inc.")).toBe("Cloudflare Inc");
    expect(normalizeCompanyDisplayName("Tesla, Inc.")).toBe("Tesla Inc");
    expect(normalizeCompanyDisplayName("Shopify Inc.")).toBe("Shopify Inc");
    expect(normalizeCompanyDisplayName("Apple Inc")).toBe("Apple Inc");
    expect(normalizeCompanyDisplayName("NVIDIA Corp")).toBe("NVIDIA Corp");
  });
});

describe("companyDisplayName", () => {
  it("uses catalog names for direct holdings and filing-style names for look-through rows", () => {
    expect(companyDisplayName("US18915M1071", "NET")).toBe("Cloudflare Inc");
    expect(companyDisplayName("US88160R1014", "Tesla Inc")).toBe("Tesla Inc");
    expect(companyDisplayName("CA82509L1076", "Shopify Inc.")).toBe("Shopify Inc");
    expect(companyDisplayName("US0378331005", "Apple Inc")).toBe("Apple Inc");
    expect(companyDisplayName("US0231351067", "Amazon.com Inc")).toBe("Amazon.com Inc");
    expect(companyDisplayName("US67066G1040", "NVIDIA Corp")).toBe("NVIDIA Corp");
  });

  it("falls back to the ISIN when the company name is blank", () => {
    expect(companyDisplayName("US0000000001", "   ")).toBe("US0000000001");
  });
});
