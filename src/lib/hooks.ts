"use client";

import useSWR from "swr";
import useSWRInfinite from "swr/infinite";
import { useAuth } from "@/context/AuthContext";
import {
  getMe,
  getMyOrders,
  getOrderById,
  getProductById,
  searchProducts,
} from "./api";
import type {
  OrderRecord,
  Product,
  SearchProductsResult,
  UserRecord,
} from "./types";

export function useMe() {
  const { token } = useAuth();
  return useSWR<UserRecord>(
    token ? ["me", token] : null,
    ([, t]: [string, string]) => getMe(t)
  );
}

export function useMyOrders() {
  const { token } = useAuth();
  const { data, error, isLoading, mutate } = useSWR<{
    orders: OrderRecord[];
    total: number;
  }>(token ? ["my-orders", token] : null, ([, t]: [string, string]) =>
    getMyOrders(t)
  );

  return {
    orders: data?.orders ?? [],
    total: data?.total ?? 0,
    error,
    isLoading,
    mutate,
  };
}

export function useProduct(itemId?: string) {
  const cleanId = itemId ? decodeURIComponent(itemId) : null;
  const { data, error, isLoading, mutate } = useSWR<Product>(
    cleanId ? ["product", cleanId] : null,
    ([, id]: [string, string]) => getProductById(id)
  );

  return {
    product: data ?? null,
    error,
    isLoading,
    mutate,
  };
}

export function useFeaturedProducts(limit = 2) {
  const { data, error, isLoading } = useSWR<SearchProductsResult>(
    ["featured-products", limit],
    ([, l]: [string, number]) => searchProducts({ limit: l, offset: 0 })
  );

  return {
    products: data?.results ?? [],
    error,
    isLoading,
  };
}

export function useSearchProducts(query: string, pageSize = 3) {
  const getKey = (
    pageIndex: number,
    previousPageData: SearchProductsResult | null
  ) => {
    if (
      previousPageData &&
      previousPageData.results.length === 0
    ) {
      return null;
    }
    return ["search-products", query, pageIndex * pageSize, pageSize] as const;
  };

  const { data, error, isLoading, size, setSize, isValidating } =
    useSWRInfinite<SearchProductsResult>(
      getKey,
      ([, q, offset, limit]: readonly [string, string, number, number]) =>
        searchProducts({ q, offset, limit })
    );

  const results = data ? data.flatMap((page) => page.results) : [];
  const total = data?.[0]?.pagination.total ?? 0;
  const hasMore = results.length < total;
  const isLoadingMore =
    isValidating && size > 1 && data && typeof data[size - 1] === "undefined";

  return {
    results,
    total,
    hasMore,
    isLoading,
    isLoadingMore: Boolean(isLoadingMore),
    error,
    loadMore: () => setSize((prev) => prev + 1),
  };
}

export function useOrder(orderId?: string | null) {
  const { token } = useAuth();
  const { data, error, isLoading } = useSWR<OrderRecord>(
    orderId && token ? ["order", orderId, token] : null,
    ([, id, t]: [string, string, string]) => getOrderById(t, id)
  );

  return {
    order: data ?? null,
    error,
    isLoading,
  };
}
