export type Service = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
};

export type PaymentLink = {
  id: string;
  service_id: string;
  amount: number;
  label: string;
  visa_master_url: string;
  jcb_amex_url: string;
  is_active: boolean;
  sort_order: number;
};

export type Customer = {
  id: string;
  name: string;
  line_name: string;
  openchat_joined: boolean;
  openchat_joined_at: string | null;
  admin_notes: string | null;
  created_at: string;
};

export type PaymentLog = {
  id: string;
  customer_id: string;
  service_id: string;
  amount: number;
  card_brand: "visa_master" | "jcb_amex";
  clicked_at: string;
};

export type PaymentLogWithRelations = PaymentLog & {
  customers: Pick<Customer, "name" | "line_name">;
  services: Pick<Service, "name">;
};
