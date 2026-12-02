import Link from "next/link";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.topRow}>
          <nav className={styles.navLinks} aria-label="Navegación del pie">
            <Link href="/signin">Ingresar</Link>
            <Link href="/profile">Mi perfil</Link>
            <Link href="/search">Buscar</Link>
            <Link href="/logout">Logout</Link>
          </nav>

          <div className={styles.socialCol}>
            <p className={styles.socialTitle}>Redes</p>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
            >
              <img
                src="/images/twitter.svg"
                alt="Twitter"
                className={styles.socialIcon}
                width={22}
                height={22}
              />
              <span>My E-commerce</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
            >
              <img
                src="/images/instagram.svg"
                alt="Instagram"
                className={styles.socialIcon}
                width={22}
                height={22}
              />
              <span>My E-commerce</span>
            </a>
          </div>
        </div>

        <p className={styles.copyright}>©2026 Axn Devs</p>
      </div>
    </footer>
  );
}
