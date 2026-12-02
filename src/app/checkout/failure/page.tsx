"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import styles from "@/app/thanks/page.module.css";

function FailureContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className={styles.container}>
      <div className={styles.card} style={{ backgroundColor: "#fee2e2" }}>
        <h1 className={styles.title}>No se pudo completar el pago</h1>
        <p className={styles.subtitle}>
          El pago fue rechazado o cancelado en Mercado Pago. Podés intentarlo
          nuevamente desde tu perfil o elegir otro producto.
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
            Ir a mi perfil
          </Link>
          <Link href="/" className={`btn btn-azul ${styles.actionBtn}`}>
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutFailurePage() {
  return (
    <div className="page-shell">
      <Header />
      <main className="page-main">
        <Suspense fallback={<div className={styles.container}><p>Cargando...</p></div>}>
          <FailureContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
