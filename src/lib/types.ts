export interface Product {
  objectID: string;
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  stock: number;
  inStock: boolean;
  category?: string;
  images: string[];
}

export interface SearchProductsResult {
  results: Product[];
  pagination: {
    offset: number;
    limit: number;
    total: number;
  };
}

export interface UserAddress {
  street?: string;
  number?: string;
  apartment?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  notes?: string;
}

export interface UserRecord {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  address: UserAddress;
  created_at: string;
  updated_at: string;
}

export type OrderStatus = "pending" | "paid" | "rejected" | "cancelled";

export interface ProductSnapshot {
  id: string;
  title: string;
  price: number;
  currency: string;
  image?: string;
}

export interface OrderRecord {
  id: string;
  user_id: string;
  product_id: string;
  product_snapshot: ProductSnapshot;
  additional_info: Record<string, unknown>;
  status: OrderStatus;
  external_payment_id: string | null;
  mp_preference_id: string | null;
  mp_init_point: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateOrderResponse {
  orderId: string;
  url: string;
  sandboxUrl: string;
  status: OrderStatus;
  order: OrderRecord;
}

export interface SendAuthCodeResponse {
  message: string;
  email: string;
  userCreated: boolean;
  expiresAt: string;
  emailProvider?: string;
}

export interface VerifyAuthCodeResponse {
  token: string;
  user: UserRecord;
}
