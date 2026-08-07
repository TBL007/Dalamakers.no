"use client";

import ContactMap from "../components/contact-map";
import styles from "./page.module.css";

const socialLinks = [
  {
    href: "https://www.facebook.com/MakerspaceBrumunddal",
    label: "Følg vår Facebook-side",
    icon: "fab fa-facebook",
  },
  {
    href: "https://discord.gg/BwqGpPex9V",
    label: "Bli med i vår Discord",
    icon: "fab fa-discord",
  },
  {
    href: "https://www.facebook.com/groups/1175196542617077/",
    label: "Facebook Gruppe",
    icon: "fab fa-facebook-square",
  },
];

export default function KontaktOssPage() {
  return (
    <main className={styles.kontaktOssPage}>
      <section className={styles.contactInfo}>
        <h2>Ta Kontakt!</h2>
        <p>
          Har du spørsmål? Send oss en e-post på{" "}
          <a href="mailto:post@dalamakers.no">post@dalamakers.no</a> eller{" "}
          <a href="https://www.facebook.com/messages/t/199245720667673">
            message
          </a>{" "}
          på sosiale medier!
        </p>
        <div className={styles.socialContact}>
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
            >
              <i className={link.icon} /> {link.label}
            </a>
          ))}
        </div>

        <h2>Her Finner du Oss</h2>
        <p className={styles.address}>
          <i className="fas fa-map-marker-alt" aria-hidden="true" />
          Nygata 12, 2380 Brumunddal. Inngang fra parkeringsplassen.
        </p>
        <ContactMap className={styles.map} />
      </section>
    </main>
  );
}
