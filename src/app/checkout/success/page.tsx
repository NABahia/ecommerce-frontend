"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

function SuccessRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const qs = searchParams.toString();
    router.replace(qs ? `/thanks?${qs}` : "/thanks");
  }, [router, searchParams]);

  return <p style={{ textAlign: "center", padding: "64px 20px" }}>Redirigiendo...</p>;
}

export default function CheckoutSuccessPage() {
  return (
    <div className="page-shell">
      <Header />
      <main className="page-main">
        <Suspense fallback={<p style={{ textAlign: "center", padding: "64px 20px" }}>Redirigiendo...</p>}>
          <SuccessRedirect />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
