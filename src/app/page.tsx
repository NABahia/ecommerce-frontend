"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { useFeaturedProducts } from "@/lib/hooks";
import { Button, Input, Subtitle, Title } from "@/ui";
import styles from "./page.module.css";

export default function HomePage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { products: featured, isLoading, error } = useFeaturedProducts(2);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(
      trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search"
    );
  }

  return (
    <div className="page-shell">
      <Header showSearch={false} />

      <main className="page-main">
        <section className={styles.hero}>
          <Title $align="center" className={styles.heroTitle}>
            El mejor e-commerce
          </Title>
          <form onSubmit={handleSearch} className={styles.heroForm}>
            <Input
              type="search"
              $centered
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Encontrá tu producto ideal"
              aria-label="Buscar productos"
              className={styles.heroInput}
            />
            <Button
              type="submit"
              $variant="azul"
              $size="sm"
              $fullWidth
              className={styles.heroBtn}
            >
              Buscar
            </Button>
          </form>
        </section>

        <section className={styles.featuredSection}>
          <Subtitle $align="center" className={styles.featuredTitle}>
            Productos destacados
          </Subtitle>

          {isLoading ? (
            <p className={styles.statusText}>Cargando productos destacados...</p>
          ) : error ? (
            <p className={styles.statusText}>
              {error instanceof Error
                ? error.message
                : "No pudimos cargar los productos destacados"}
            </p>
          ) : featured.length === 0 ? (
            <p className={styles.statusText}>
              No hay productos destacados disponibles en este momento.
            </p>
          ) : (
            <div className={styles.featuredGrid}>
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
