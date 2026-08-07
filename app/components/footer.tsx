import Image from "next/image";
import styles from "./site-shell.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerAbout}>
          <img
            src="/images/logo_with_text_compressed.avif"
            alt="DalaMakers logo"
            className={styles.footerLogo}
          />
          <p>Et magisk, kreativt verksted der du kan slippe fantasien fri.</p>
          <p>En plass du kan skape det du vil, døgnet rundt.</p>
          <p>Bygd på deling av kunnskap og fellesskap.</p>
        </div>

        <div className={styles.footerContact}>
          <h3>Kontaktinformasjon</h3>
          <p>
            <i className="fas fa-inbox" aria-hidden="true" /> E-post:{" "}
            <a href="mailto:post@dalamakers.no">post@dalamakers.no</a>
          </p>
          <p>
            <i className="fas fa-map-marker-alt" aria-hidden="true" /> Adresse:
            Nygata 12, 2380 Brumunddal
          </p>
          <p>Inngang fra parkeringsplassen.</p>
        </div>

        <div className={styles.footerSocial}>
          <h3>Følg Oss</h3>
          <div className={styles.socialIcons}>
            <a
              href="https://discord.gg/BwqGpPex9V"
              target="_blank"
              rel="noreferrer"
              aria-label="Bli med i vår Discord"
            >
              <i className="fab fa-discord" />
            </a>
            <a
              href="https://www.facebook.com/MakerspaceBrumunddal"
              target="_blank"
              rel="noreferrer"
              aria-label="Følg DalaMakers på Facebook"
            >
              <i className="fab fa-facebook-square" />
            </a>
            <a
              href="https://www.youtube.com/channel/UCXolGCb12B-5y8amRNW5PMA"
              target="_blank"
              rel="noreferrer"
              aria-label="Se DalaMakers på YouTube"
            >
              <i className="fab fa-youtube" />
            </a>
            <a
              href="https://github.com/DalaMakers"
              target="_blank"
              rel="noreferrer"
              aria-label="Utforsk DalaMakers på GitHub"
            >
              <i className="fab fa-github" />
            </a>
            <a
              href="https://instagram.com/dala.makers"
              target="_blank"
              rel="noreferrer"
              aria-label="Utforsk DalaMakers på Instagram"
            >
              <i className="fab fa-instagram" />
            </a>
          </div>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>&copy; 2025 DalaMakers. Alle rettigheter forbeholdt.</p>
      </div>
    </footer>
  );
}
