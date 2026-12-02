"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { formatPrice } from "@/lib/api";
import { useOrder } from "@/lib/hooks";
import { Body, ButtonLink, Subtitle } from "@/ui";
import styles from "./page.module.css";

function ThanksContent() {
  const searchParams = useSearchParams();

  const orderId =
    searchParams.get("orderId") || searchParams.get("external_reference");
  const paymentId =
    searchParams.get("payment_id") || searchParams.get("collection_id");
  const statusParam =
    searchParams.get("status") || searchParams.get("collection_status");

  const { order } = useOrder(orderId);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <Subtitle $align="center" className={styles.title}>
          ¡Gracias por tu compra!
        </Subtitle>
        <Body $align="center" className={styles.subtitle}>
          Tu operación fue procesada. Podés seguir el estado de tu orden desde
          tu perfil.
        </Body>

        {(order || orderId || paymentId) && (
          <div className={styles.orderBox}>
            {order && (
              <>
                <p>
                  <strong>Producto:</strong> {order.product_snapshot.title}
                </p>
                <p>
                  <strong>Total:</strong>{" "}
                  {formatPrice(
                    order.product_snapshot.price,
                    order.product_snapshot.currency
                  )}
                </p>
                <p>
                  <strong>Estado de la orden:</strong> {order.status}
                </p>
              </>
            )}
            {orderId && (
              <p>
                <strong>Orden ID:</strong> {orderId}
              </p>
            )}
            {paymentId && (
              <p>
                <strong>Pago ID:</strong> {paymentId}
              </p>
            )}
            {statusParam && !order && (
              <p>
                <strong>Estado:</strong> {statusParam}
              </p>
            )}
          </div>
        )}

        <div className={styles.actions}>
          <ButtonLink
            href="/profile"
            $variant="naranja"
            $size="md"
            $fullWidth
            className={styles.actionBtn}
          >
            Ver mis órdenes
          </ButtonLink>
          <ButtonLink
            href="/"
            $variant="azul"
            $size="md"
            $fullWidth
            className={styles.actionBtn}
          >
            Volver al inicio
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

export default function ThanksPage() {
  return (
    <div className="page-shell">
      <Header />
      <main className="page-main">
        <Suspense
          fallback={
            <div className={styles.container}>
              <p>Cargando confirmación...</p>
            </div>
          }
        >
          <ThanksContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
