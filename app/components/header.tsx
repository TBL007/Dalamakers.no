"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./site-shell.module.css";
import ThemeToggle from "./theme-toggle";

const links = [
  { href: "/", label: "Hjem" },
  { href: "/bli-medlem", label: "Bli medlem" },
  {
    href: "https://www.google.com/maps/place/Dala+Makers/@60.8820654,10.9395469,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgID0m9OlAQ!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAC9h4noKMb4_F6-dmLECw3dBBlmN1WvogCwaxBWAm7NuUbPOcRrltqF-FkogZBIs8XbaP9W7KUFdneCL24VpD0AqLcOz94SrK4vNLyU2m3SJI9sOr33i581YYzELCAtbIkwmIUqhPdV5%3Dw114-h86-k-no!7i3984!8i2988!4m7!3m6!1s0x4641df598a2afd09:0x6d49773f4d245b3!8m2!3d60.8821535!4d10.9390255!10e5!16s%2Fg%2F11gl4krr2g",
    label: "Galleri",
    external: false,
  },
  { href: "/kontakt-oss", label: "Kontakt oss" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const pathname = usePathname();

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("dalamakers-theme") as
      | "light"
      | "dark"
      | null;
    const preferredTheme =
      storedTheme ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
    setTheme(preferredTheme);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("dalamakers-theme", theme);
  }, [theme]);

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo} aria-label="DalaMakers hjem">
          <Image
            src="/images/logo_with_text_compressed.avif"
            alt="DalaMakers logo"
            width={180}
            height={48}
          />
        </Link>

        <ul
          className={`${styles.navItems} ${menuOpen ? styles.navItemsShow : ""}`}
        >
          {links.map((link) => {
            const isActive = pathname === link.href;
            const content = (
              <>
                {link.label}
                {link.external ? (
                  <i className="fas fa-external-link-alt" aria-hidden="true" />
                ) : null}
              </>
            );

            return (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${styles.navLink} ${
                      isActive ? styles.active : ""
                    }`}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className={`${styles.navLink} ${
                      isActive ? styles.active : ""
                    }`}
                  >
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className={styles.navActions}>
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle meny"
          >
            <i className="fas fa-bars" aria-hidden="true" />
            <span>Meny</span>
          </button>

          <ThemeToggle
            theme={theme}
            onToggle={() =>
              setTheme((current) => (current === "light" ? "dark" : "light"))
            }
          />
        </div>
      </nav>
    </header>
  );
}
