"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { formatPrice, updateMe } from "@/lib/api";
import { useMyOrders } from "@/lib/hooks";
import type { OrderRecord, UserRecord } from "@/lib/types";
import { Button, Subtitle, TextField } from "@/ui";
import styles from "./page.module.css";

const STATUS_LABELS: Record<OrderRecord["status"], string> = {
  paid: "Pagada",
  pending: "Pendiente",
  rejected: "Rechazada",
  cancelled: "Cancelada",
};

function ProfileForm({
  token,
  user,
  onUpdated,
}: {
  token: string;
  user: UserRecord;
  onUpdated: (user: UserRecord) => void;
}) {
  const [name, setName] = useState(user.name ?? "");
  const [street, setStreet] = useState(user.address?.street ?? "");
  const [phone, setPhone] = useState(user.phone ?? "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSave(e: FormEvent) {
    e.preventDefault();

    const payload: {
      name?: string;
      phone?: string;
      address?: { street?: string };
    } = {};

    if (name.trim()) payload.name = name.trim();
    if (phone.trim()) payload.phone = phone.trim();
    if (street.trim()) {
      payload.address = {
        ...user.address,
        street: street.trim(),
      };
    }

    if (Object.keys(payload).length === 0) {
      setError("Completá al menos un campo para guardar.");
      return;
    }

    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const updated = await updateMe(token, payload);
      onUpdated(updated);
      setMessage("Perfil actualizado correctamente.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No pudimos actualizar tu perfil."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className={styles.formCard}>
      <Subtitle className={styles.title}>Perfil</Subtitle>

      {message && <p className={styles.successText}>{message}</p>}
      {error && <p className={styles.errorText}>{error}</p>}

      <form onSubmit={handleSave} className={styles.form}>
        <TextField
          id="profile-name"
          label="Nombre Completo"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tu nombre completo"
        />

        <TextField
          id="profile-address"
          label="Dirección"
          type="text"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
          placeholder="Calle y altura"
        />

        <TextField
          id="profile-phone"
          label="Teléfono"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="11 1234 5678"
        />

        <Button
          type="submit"
          $variant="naranja"
          $size="md"
          $fullWidth
          disabled={saving}
          className={styles.submitBtn}
        >
          {saving ? "Guardando..." : "Guardar"}
        </Button>
      </form>
    </section>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const { token, user, isLoading, isAuthenticated, updateUser } = useAuth();
  const { orders, isLoading: loadingOrders } = useMyOrders();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/signin?redirect=/profile");
    }
  }, [isLoading, isAuthenticated, router]);

  return (
    <div className="page-shell">
      <Header />

      <main className="page-main">
        <div className={styles.container}>
          {isLoading || !isAuthenticated || !token || !user ? (
            <p>Cargando perfil...</p>
          ) : (
            <>
              <ProfileForm
                key={user.id}
                token={token}
                user={user}
                onUpdated={updateUser}
              />

              <section className={styles.ordersSection}>
                <h2 className={styles.ordersTitle}>Mis órdenes</h2>
                {loadingOrders ? (
                  <p>Cargando órdenes...</p>
                ) : orders.length === 0 ? (
                  <p>Todavía no realizaste compras.</p>
                ) : (
                  <div className={styles.ordersList}>
                    {orders.map((order) => (
                      <div key={order.id} className={styles.orderItem}>
                        <div className={styles.orderTop}>
                          <span className={styles.orderProduct}>
                            {order.product_snapshot.title}
                          </span>
                          <span className={styles.orderPrice}>
                            {formatPrice(
                              order.product_snapshot.price,
                              order.product_snapshot.currency
                            )}
                          </span>
                        </div>
                        <div className={styles.orderMeta}>
                          <span
                            className={`${styles.badge} ${
                              order.status === "paid"
                                ? styles.badgePaid
                                : order.status === "pending"
                                  ? styles.badgePending
                                  : styles.badgeRejected
                            }`}
                          >
                            {STATUS_LABELS[order.status]}
                          </span>
                          <span>
                            {new Date(order.created_at).toLocaleDateString(
                              "es-AR"
                            )}
                          </span>
                          {order.status === "pending" && order.mp_init_point && (
                            <a
                              href={order.mp_init_point}
                              className={styles.payLink}
                            >
                              Completar pago
                            </a>
                          )}
                          {order.status !== "paid" && !order.mp_init_point && (
                            <Link
                              href={`/checkout/${encodeURIComponent(order.product_id)}`}
                              className={styles.payLink}
                            >
                              Reintentar checkout
                            </Link>
                          )}
                          <Link
                            href={`/item/${encodeURIComponent(order.product_id)}`}
                            className={styles.payLink}
                          >
                            Ver producto
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
