export type Role = "user" | "admin";

export type User = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  created_at: string;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  tagline: string | null;
  description: string | null;
  /** Rate for 1 kg in paise (1 INR = 100 paise). */
  price_per_kg_paise: number;
  min_order_grams: number;
  step_grams: number;
  active: boolean;
  in_stock: boolean;
  position: number;
  image_url: string | null;
  updated_at: string;
};

export const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "out_for_delivery",
  "delivered",
  "cancelled",
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type OrderItem = {
  id: number;
  product_id: number;
  product_name: string;
  price_per_kg_paise: number;
  grams: number;
  line_total_paise: number;
};

export type Order = {
  id: number;
  number: string;
  status: OrderStatus;
  total_paise: number;
  payment_method: string;
  shipping_name: string;
  phone: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
  items: OrderItem[];
  user?: { id: number; name: string; email: string };
};

export type PageMeta = { page: number; per: number; total: number; total_pages: number };

export type AdminStats = {
  orders_total: number;
  orders_pending: number;
  revenue_paise: number;
  users_total: number;
  products_active: number;
};
