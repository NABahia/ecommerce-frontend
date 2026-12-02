"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { useSearchProducts } from "@/lib/hooks";
import styles from "./page.module.css";

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";

  const {
    results,
    total,
    hasMore,
    isLoading,
    isLoadingMore,
    error,
    loadMore,
  } = useSearchProducts(q, 3);

  return (
    <>
      <Header showMobileSearch={true} initialQuery={q} key={q} />

      <main className="page-main">
        <div className={styles.container}>
          {isLoading ? (
            <p className={styles.statusText}>Buscando productos...</p>
          ) : error ? (
            <p className={styles.statusText}>
              {error instanceof Error
                ? error.message
                : "No pudimos realizar la búsqueda."}
            </p>
          ) : (
            <>
              <p className={styles.countText}>
                {results.length} resultados de {total}
                {q ? ` para "${q}"` : ""}
              </p>

              {results.length === 0 ? (
                <p className={styles.statusText}>
                  No encontramos productos que coincidan con tu búsqueda.
                </p>
              ) : (
                <div className={styles.grid}>
                  {results.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}

              {hasMore && (
                <div className={styles.loadMoreWrap}>
                  <button
                    type="button"
                    onClick={loadMore}
                    disabled={isLoadingMore}
                    className={styles.loadMoreBtn}
                  >
                    {isLoadingMore ? "cargando..." : "ver más >"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </>
  );
}

export default function SearchPage() {
  return (
    <div className="page-shell">
      <Suspense
        fallback={
          <>
            <Header showMobileSearch={true} />
            <main className="page-main">
              <div className={styles.container}>
                <p className={styles.statusText}>Cargando búsqueda...</p>
              </div>
            </main>
          </>
        }
      >
        <SearchContent />
      </Suspense>
      <Footer />
    </div>
  );
}
