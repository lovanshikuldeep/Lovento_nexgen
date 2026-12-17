/**
 * Storefront copy. The shop is currently framed for business buyers (B2B).
 * When consumers (B2C) are welcomed later, this is the one place to retune the wording;
 * pages and components only read from here.
 */
export const NAV = [
  { href: "/products", label: "Products" },
  { href: "/#why-us", label: "Why us" },
  { href: "/#how-it-works", label: "How it works" },
];

export const HERO = {
  eyebrow: "Farm-direct supply for businesses",
  title: "Fresh mushrooms and green peas, supplied in bulk.",
  lead: "Order by the kilogram straight from the farm that grows it. Consistent quality and simple ordering for restaurants, hotels, caterers and retailers.",
  primaryCta: { href: "/products", label: "Browse products" },
  secondaryCta: { href: "/register", label: "Create business account" },
  highlights: ["Direct from our farm", "Order by the kilogram", "Pay on delivery"],
};

export const SEGMENTS = [
  { title: "Restaurants & hotels", body: "Reliable supply of fresh produce for busy kitchens." },
  { title: "Caterers & canteens", body: "Bulk quantities for events and institutional meals." },
  { title: "Grocers & retailers", body: "Farm-fresh stock for your shelves and freezers." },
  { title: "Food processors", body: "Raw produce in volume for further processing." },
];

export const PERKS = [
  { title: "No middlemen", body: "We grow it, we pack it, you receive it. Fewer hands, fresher produce." },
  { title: "Order exactly what you need", body: "Specify quantities in kilograms. Minimum order quantities are shown on every product." },
  { title: "Frozen at peak freshness", body: "Green peas are flash-frozen within hours of harvest." },
  { title: "Pay on delivery", body: "Inspect your order first, then pay. No advance payment." },
];

export const STEPS = [
  { n: "1", title: "Create a business account", body: "Register with your contact details to start ordering." },
  { n: "2", title: "Choose products and quantities", body: "Add products to your cart by the kilogram." },
  { n: "3", title: "We pack and deliver", body: "Your order is picked and packed fresh from our farm. Pay when it arrives." },
];

export const CATALOGUE = {
  title: "Shop",
  lead: "Rates are per kilogram. Minimum order quantities apply per product, and you pay on delivery.",
};

export const AUTH = {
  loginTitle: "Sign in",
  loginLead: "Access your business account to place and track orders.",
  registerTitle: "Create a business account",
  registerLead: "Set up your account to start placing bulk orders. It takes about a minute.",
};
