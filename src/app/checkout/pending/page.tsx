"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import styles from "@/app/thanks/page.module.css";

function PendingContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className={styles.container}>
      <div className={styles.card} style={{ backgroundColor: "#fef3c7" }}>
        <h1 className={styles.title}>Pago pendiente</h1>
        <p className={styles.subtitle}>
          Tu pago está siendo procesado por Mercado Pago. Cuando se acredite,
          verás el estado actualizado en tu perfil.
        </p>
        {orderId && (
          <div className={styles.orderBox}>
            <p>
              <strong>Orden ID:</strong> {orderId}
            </p>
          </div>
        )}
        <div className={styles.actions}>
          <Link href="/profile" className={`btn btn-naranja ${styles.actionBtn}`}>
            Ver mis órdenes
          </Link>
          <Link href="/" className={`btn btn-azul ${styles.actionBtn}`}>
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPendingPage() {
  return (
    <div className="page-shell">
      <Header />
      <main className="page-main">
        <Suspense fallback={<div className={styles.container}><p>Cargando...</p></div>}>
          <PendingContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
