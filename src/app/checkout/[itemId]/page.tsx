"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { createOrder, formatPrice } from "@/lib/api";
import { useProduct } from "@/lib/hooks";
import { Button, ButtonLink, Subtitle } from "@/ui";
import styles from "./page.module.css";

function CheckoutContent() {
  const params = useParams<{ itemId: string }>();
  const router = useRouter();
  const itemId = params?.itemId ? decodeURIComponent(params.itemId) : "";

  const { token, user, isLoading, isAuthenticated } = useAuth();
  const { product, isLoading: loadingProduct, error: productError } =
    useProduct(itemId);

  const [creatingOrder, setCreatingOrder] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated && itemId) {
      router.replace(
        `/signin?redirect=${encodeURIComponent(`/checkout/${itemId}`)}`
      );
    }
  }, [isLoading, isAuthenticated, itemId, router]);

  async function handleStartPayment() {
    if (!token || !product) return;
    setCreatingOrder(true);
    setPaymentError(null);
    try {
      const orderRes = await createOrder(token, product.id);
      const targetUrl = orderRes.sandboxUrl || orderRes.url;
      if (!targetUrl) {
        throw new Error("No recibimos el link de pago de Mercado Pago.");
      }
      window.location.href = targetUrl;
    } catch (err) {
      setPaymentError(
        err instanceof Error
          ? err.message
          : "No pudimos iniciar el pago con Mercado Pago."
      );
      setCreatingOrder(false);
    }
  }

  const imageSrc =
    product?.images && product.images.length > 0
      ? product.images[0]
      : "/images/product-placeholder.png";

  return (
    <div className={styles.container}>
      {isLoading || !isAuthenticated || loadingProduct ? (
        <p>Preparando tu checkout...</p>
      ) : productError && !product ? (
        <div className={styles.card}>
          <Subtitle className={styles.title}>Checkout</Subtitle>
          <p className={styles.errorText}>
            {productError instanceof Error
              ? productError.message
              : "No pudimos cargar el producto para el checkout."}
          </p>
          <ButtonLink
            href="/"
            $variant="azul"
            $size="md"
            $fullWidth
            className={styles.secondaryBtn}
          >
            Volver al inicio
          </ButtonLink>
        </div>
      ) : product ? (
        <div className={styles.card}>
          <Subtitle className={styles.title}>Confirmar compra</Subtitle>

          {paymentError && <p className={styles.errorText}>{paymentError}</p>}

          <div className={styles.productRow}>
            <img
              src={imageSrc}
              alt={product.title}
              className={styles.productThumb}
            />
            <div className={styles.productInfo}>
              <span className={styles.productTitle}>{product.title}</span>
              <span className={styles.productPrice}>
                {formatPrice(product.price, product.currency)}
              </span>
            </div>
          </div>

          <div className={styles.buyerInfo}>
            <p>
              <strong>Comprador:</strong> {user?.name || user?.email}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
            <p>
              <strong>Dirección de envío:</strong>{" "}
              {user?.address?.street
                ? user.address.street
                : "Sin dirección cargada"}
            </p>
            <Link href="/profile" className={styles.editProfileLink}>
              Editar datos en Mi perfil
            </Link>
          </div>

          <Button
            type="button"
            $variant="celeste"
            $size="md"
            $fullWidth
            disabled={creatingOrder || !product.inStock || product.stock <= 0}
            onClick={handleStartPayment}
            className={styles.payBtn}
          >
            {creatingOrder
              ? "Redirigiendo a Mercado Pago..."
              : "Pagar con Mercado Pago"}
          </Button>

          <p className={styles.testNote}>
            Al continuar serás redirigido al Checkout Pro de Mercado Pago
            (modo sandbox/prueba) para completar el pago con tarjetas de
            prueba.
          </p>
        </div>
      ) : null}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="page-shell">
      <Header />
      <main className="page-main">
        <Suspense
          fallback={
            <div className={styles.container}>
              <p>Preparando tu checkout...</p>
            </div>
          }
        >
          <CheckoutContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
