"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "@/app/styles/site-shell.module.css";
import ThemeToggle from "./theme-toggle";

const links = [
  { href: "/", label: "Hjem" },
  { href: "/bli-medlem/", label: "Bli medlem" },
  {
    href: "/galleri/",
    label: "Galleri",
    external: false,
  },
  { href: "/kontakt-oss/", label: "Kontakt oss" },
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
            console.log(link.href, pathname);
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
                    onClick={() => setMenuOpen(false)}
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
                    onClick={() => setMenuOpen(false)}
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
