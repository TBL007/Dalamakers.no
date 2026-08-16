import styles from "@/app/styles/site-shell.module.css";

interface ThemeToggleProps {
  theme: "light" | "dark";
  onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      className={styles.themeToggle}
      onClick={onToggle}
      aria-label="Bytt tema"
    >
      <i
        className={theme === "light" ? "fas fa-moon" : "fas fa-sun"}
        aria-hidden="true"
      />
      <span>{theme === "light" ? "Dark" : "Light"}</span>
    </button>
  );
}
