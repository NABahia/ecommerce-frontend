"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Button, ButtonLink, Input, Logo } from "@/ui";
import styles from "./Header.module.css";

interface HeaderProps {
  showSearch?: boolean;
  showMobileSearch?: boolean;
  initialQuery?: string;
}

export function Header({
  showSearch = true,
  showMobileSearch = false,
  initialQuery = "",
}: HeaderProps) {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState(initialQuery);

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    setMenuOpen(false);
    router.push(
      trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search"
    );
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Logo onClick={() => setMenuOpen(false)} />

        {showSearch && (
          <form onSubmit={handleSearchSubmit} className={styles.desktopSearch}>
            <Input
              type="search"
              $dark
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Encontrá tu producto ideal"
              aria-label="Buscar productos"
              className={styles.desktopSearchInput}
            />
            <Button
              type="submit"
              $variant="naranja"
              $size="sm"
              className={styles.desktopSearchBtn}
            >
              Buscar
            </Button>
          </form>
        )}

        <div className={styles.desktopAuth}>
          {isAuthenticated && user ? (
            <div className={styles.userInfo}>
              <Link href="/profile" className={styles.userEmail}>
                {user.email}
              </Link>
              <Link href="/logout" className={styles.logoutLink}>
                Cerrar sesión
              </Link>
            </div>
          ) : (
            <ButtonLink
              href="/signin"
              $variant="fucsia"
              $size="sm"
              className={styles.loginBtn}
            >
              Ingresar
            </ButtonLink>
          )}
        </div>

        {menuOpen ? (
          <button
            type="button"
            className={styles.burgerClose}
            onClick={() => setMenuOpen(false)}
            aria-label="Cerrar menú"
          >
            ✕
          </button>
        ) : (
          <button
            type="button"
            className={styles.burgerBtn}
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
          >
            <span className={styles.burgerBar} />
            <span className={styles.burgerBar} />
            <span className={styles.burgerBar} />
          </button>
        )}
      </div>

      {menuOpen && (
        <nav className={styles.mobileMenu} aria-label="Menú móvil">
          <div className={styles.mobileMenuLinks}>
            <Link
              href="/signin"
              className={styles.mobileMenuLink}
              onClick={() => setMenuOpen(false)}
            >
              Ingresar
            </Link>
            <Link
              href="/profile"
              className={styles.mobileMenuLink}
              onClick={() => setMenuOpen(false)}
            >
              Mi perfil
            </Link>
            <Link
              href="/search"
              className={styles.mobileMenuLink}
              onClick={() => setMenuOpen(false)}
            >
              Buscar
            </Link>
          </div>

          {isAuthenticated && user && (
            <div className={styles.mobileMenuSession}>
              <span className={styles.mobileMenuEmail}>{user.email}</span>
              <Link
                href="/logout"
                className={styles.mobileMenuLogout}
                onClick={() => setMenuOpen(false)}
              >
                Cerrar sesión
              </Link>
            </div>
          )}
        </nav>
      )}

      {!menuOpen && showMobileSearch && (
        <form onSubmit={handleSearchSubmit} className={styles.mobileSearchBar}>
          <Input
            type="search"
            $dark
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Encontrá tu producto ideal"
            aria-label="Buscar productos"
            className={styles.mobileSearchInput}
          />
          <Button
            type="submit"
            $variant="naranja"
            $size="sm"
            $fullWidth
            className={styles.mobileSearchBtn}
          >
            Buscar
          </Button>
        </form>
      )}
    </header>
  );
}
