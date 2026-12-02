"use client";

import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { formatPrice } from "@/lib/api";
import { useProduct } from "@/lib/hooks";
import { Body, Button, Subtitle, Title } from "@/ui";
import styles from "./page.module.css";

function ItemDetailContent() {
  const params = useParams<{ itemId: string }>();
  const router = useRouter();
  const { product, isLoading, error } = useProduct(params?.itemId);

  const imageSrc =
    product?.images && product.images.length > 0
      ? product.images[0]
      : "/images/product-placeholder.png";

  const outOfStock = product ? !product.inStock || product.stock <= 0 : false;

  return (
    <div className={styles.container}>
      {isLoading ? (
        <p className={styles.statusText}>Cargando producto...</p>
      ) : error || !product ? (
        <p className={styles.statusText}>
          {error instanceof Error
            ? error.message
            : "Producto no encontrado."}
        </p>
      ) : (
        <div className={styles.layout}>
          <div className={styles.imageWrap}>
            <img
              src={imageSrc}
              alt={product.title}
              className={styles.image}
            />
          </div>

          <div className={styles.details}>
            <Subtitle className={styles.title}>{product.title}</Subtitle>
            <Title className={styles.price}>
              {formatPrice(product.price, product.currency)}
            </Title>

            <Button
              type="button"
              $variant="celeste"
              $size="lg"
              $fullWidth
              disabled={outOfStock}
              onClick={() =>
                router.push(`/checkout/${encodeURIComponent(product.id)}`)
              }
              className={styles.buyBtn}
            >
              {outOfStock ? "Sin stock" : "Comprar"}
            </Button>

            <p className={styles.stockBadge}>
              {outOfStock
                ? "Actualmente sin stock"
                : `Stock disponible: ${product.stock}`}
            </p>

            <Body className={styles.description}>
              {product.description
                ? `Descripción: ${product.description}`
                : "Sin descripción adicional."}
            </Body>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ItemDetailPage() {
  return (
    <div className="page-shell">
      <Header showMobileSearch={true} />
      <main className="page-main">
        <Suspense
          fallback={
            <div className={styles.container}>
              <p className={styles.statusText}>Cargando producto...</p>
            </div>
          }
        >
          <ItemDetailContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
