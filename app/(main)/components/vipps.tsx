import styles from "@/app/styles/page.module.css";

interface vippsProps {
  fixed: boolean;
}

export default function Vipps({ fixed }: vippsProps) {
  return (
    <a
      href="https://qr.vipps.no/vp/iVkHrMj0p"
      className={styles.vippsSupportLink}
    >
      <div
        className={styles.vippsSupportBox}
        style={{ position: fixed ? "fixed" : "relative" }}
      >
        <img
          src="/images/vipps-rgb-orange-neg.png"
          alt="Vipps logo"
          className={styles.vippsLogo}
        />
        <h4>{fixed ? "Glemt å betale?" : "Bli medlem"}</h4>
        <div className={styles.vippsNumberDisplay}>
          <strong>509204</strong>
        </div>
      </div>
    </a>
  );
}
