export const SITE = {
  name: "Lovento",
  tagline: "Farm-direct mushrooms & green peas for businesses",
  description:
    "Bulk supply of fresh mushrooms and frozen green peas, direct from our farm. Order by the kilogram for restaurants, hotels, caterers and retailers.",
  // Shown in the footer only when configured (no made-up contact details).
  email: process.env.SITE_CONTACT_EMAIL,
  phone: process.env.SITE_CONTACT_PHONE,
  url: process.env.SITE_URL ?? "http://localhost:3001",
};
