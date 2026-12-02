import type {
  CreateOrderResponse,
  OrderRecord,
  Product,
  SearchProductsResult,
  SendAuthCodeResponse,
  UserAddress,
  UserRecord,
  VerifyAuthCodeResponse,
} from "./types";

const DEFAULT_API_BASE_URL = "https://ecommerce-api-zeta-opal.vercel.app/api";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/$/, "");

export class ApiClientError extends Error {
  status: number;
  details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.details = details;
  }
}

async function apiFetch<T>(
  path: string,
  options: {
    method?: string;
    body?: unknown;
    token?: string | null;
    cache?: RequestCache;
  } = {}
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: options.cache ?? "no-store",
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      (data && typeof data === "object" && "error" in data && String(data.error)) ||
      `Error ${response.status} al consultar la API`;
    const details =
      data && typeof data === "object" && "details" in data
        ? data.details
        : undefined;
    throw new ApiClientError(response.status, message, details);
  }

  return data as T;
}

export function sendAuthCode(email: string): Promise<SendAuthCodeResponse> {
  return apiFetch<SendAuthCodeResponse>("/auth", {
    method: "POST",
    body: { email },
  });
}

export function verifyAuthCode(
  email: string,
  code: string
): Promise<VerifyAuthCodeResponse> {
  return apiFetch<VerifyAuthCodeResponse>("/auth/token", {
    method: "POST",
    body: { email, code },
  });
}

export function getMe(token: string): Promise<UserRecord> {
  return apiFetch<UserRecord>("/me", {
    method: "GET",
    token,
  });
}

export function updateMe(
  token: string,
  payload: {
    name?: string;
    phone?: string;
    address?: UserAddress;
  }
): Promise<UserRecord> {
  return apiFetch<UserRecord>("/me", {
    method: "PATCH",
    token,
    body: payload,
  });
}

export function searchProducts(params: {
  q?: string;
  offset?: number;
  limit?: number;
}): Promise<SearchProductsResult> {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  if (params.offset !== undefined) search.set("offset", String(params.offset));
  if (params.limit !== undefined) search.set("limit", String(params.limit));
  const qs = search.toString();
  return apiFetch<SearchProductsResult>(`/search${qs ? `?${qs}` : ""}`);
}

export function getProductById(id: string): Promise<Product> {
  return apiFetch<Product>(`/products/${encodeURIComponent(id)}`);
}

export function createOrder(
  token: string,
  productId: string,
  additionalInfo?: Record<string, unknown>
): Promise<CreateOrderResponse> {
  return apiFetch<CreateOrderResponse>(
    `/order?productId=${encodeURIComponent(productId)}`,
    {
      method: "POST",
      token,
      body: additionalInfo ? { additional_info: additionalInfo } : {},
    }
  );
}

export function getMyOrders(
  token: string
): Promise<{ orders: OrderRecord[]; total: number }> {
  return apiFetch<{ orders: OrderRecord[]; total: number }>("/me/orders", {
    method: "GET",
    token,
  });
}

export function getOrderById(
  token: string,
  orderId: string
): Promise<OrderRecord> {
  return apiFetch<OrderRecord>(`/order/${encodeURIComponent(orderId)}`, {
    method: "GET",
    token,
  });
}

export function formatPrice(price: number, currency = "ARS"): string {
  const rounded = Number.isInteger(price) ? price : Number(price.toFixed(2));
  if (currency === "USD") {
    return `US$${rounded.toLocaleString("es-AR")}`;
  }
  return `$${rounded.toLocaleString("es-AR")}`;
}
