"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { sendAuthCode, verifyAuthCode } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { Body, Button, Subtitle, TextField } from "@/ui";
import styles from "./page.module.css";

function SigninContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setSession } = useAuth();

  const redirectTo = searchParams.get("redirect") || "/";

  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSendCode(e: FormEvent) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Ingresá un email válido.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await sendAuthCode(trimmedEmail);
      setStep("code");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No pudimos enviar el código."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyCode(e: FormEvent) {
    e.preventDefault();
    const trimmedCode = code.trim();
    if (!trimmedCode) {
      setError("Ingresá el código que te enviamos.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await verifyAuthCode(email.trim(), trimmedCode);
      setSession(result.token, result.user);
      router.push(redirectTo);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "El código ingresado no es válido."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <Subtitle className={styles.title}>
          {step === "email" ? "Ingresar" : "Código"}
        </Subtitle>

        {error && <p className={styles.errorText}>{error}</p>}

        {step === "email" ? (
          <form onSubmit={handleSendCode} className={styles.form}>
            <TextField
              id="signin-email"
              label="Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
            />

            <Button
              type="submit"
              $variant="naranja"
              $size="md"
              $fullWidth
              disabled={loading}
              className={styles.submitBtn}
            >
              {loading ? "Enviando..." : "Continuar"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyCode} className={styles.form}>
            <TextField
              id="signin-code"
              label="Código de verificación"
              type="text"
              inputMode="numeric"
              centered
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="12345"
              className={styles.codeInput}
            />

            <Body $align="center" className={styles.helperText}>
              Te enviamos un código a tu mail
            </Body>

            <Button
              type="submit"
              $variant="naranja"
              $size="md"
              $fullWidth
              disabled={loading}
              className={styles.submitBtn}
            >
              {loading ? "Verificando..." : "Ingresar"}
            </Button>

            <button
              type="button"
              className={styles.backBtn}
              onClick={() => {
                setStep("email");
                setError(null);
              }}
            >
              Cambiar email
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function SigninPage() {
  return (
    <div className="page-shell">
      <Header />
      <main className="page-main">
        <Suspense
          fallback={
            <div className={styles.container}>
              <p>Cargando...</p>
            </div>
          }
        >
          <SigninContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
