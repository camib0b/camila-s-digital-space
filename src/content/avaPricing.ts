export const AVA_BILLING_CADENCES = ["monthly", "semester", "annual"] as const;

export type AvaBillingCadence = (typeof AVA_BILLING_CADENCES)[number];

export const AVA_DEFAULT_BILLING_CADENCE: AvaBillingCadence = "annual";

/** Chile CLP list prices. Periods are thousands separators, matching local invoices. */
export const AVA_INDIVIDUAL_PRICES = {
  desktop: {
    monthly: "$9.990",
    semester: "$54.990",
    annual: "$99.990",
  },
  pro: {
    monthly: "$19.990",
    semester: "$99.990",
    annual: "$179.990",
  },
} as const;

export const AVA_CLUB_PATHS = [
  {
    id: "base",
    annual: "$499.990",
    semester: "$289.990",
  },
  {
    id: "unlimited",
    annual: "$699.990",
    semester: "$399.990",
  },
] as const;

export type AvaClubPathId = (typeof AVA_CLUB_PATHS)[number]["id"];
