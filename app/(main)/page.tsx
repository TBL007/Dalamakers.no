"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "@/app/styles/page.module.css";
import Vipps from "./components/vipps";
import ContactMap from "./components/contact-map";

const features = [
  {
    title: "Fabrikasjon",
    description:
      "Vi har 3D-printere, laserkutter og CNC-fres for prototyper, personlige prosjekter og presisjonsarbeid.",
    bullets: [
      "3D-printere: Lag alt fra reservedeler til komplekse modeller.",
      "Laserkutter: Skjær og graver i tre, akryl, lær og mer med god nøyaktighet.",
      "CNC-fres: Form tre, plast og myke metaller til nøyaktige 2D- og 3D-former.",
    ],
    image: "/images/features/prusaXL.avif",
    imageAlt: "3D-printer i arbeid hos DalaMakers",
    icon: "fas fa-robot",
  },
  {
    title: "Elektronikkverksted",
    description:
      "Enten du vil reparere en gammel radio eller bygge en smart-hjem enhet, har vi utstyret du trenger.",
    bullets: [
      "Loddestasjoner: Profesjonelt utstyr for alle dine loddebehov.",
      "Komponenter & Verktøy: Tilgang på et utvalg av resistorer, kondensatorer og måleverktøy.",
      "Mikrokontrollere: Utforsk Arduino og Raspberry Pi for å gi prosjektene dine liv.",
    ],
    image: "/images/features/electronics.avif",
    imageAlt: "Elektronikkverksted med loddeutstyr og komponenter",
    icon: "fas fa-microchip",
  },
  {
    title: "Tradisjonelt Verksted",
    description:
      "Vi har en solid base for snekring, montering og generell prototyping.",
    bullets: [
      "Håndverktøy: Et godt utvalg av sager, hammere, tenger og mer.",
      "El-verktøy: Driller, stikksager, slipemaskiner og det du trenger for raskt arbeid.",
      "Arbeidsbenker: God plass til å montere og jobbe med prosjektene dine.",
    ],
    image: "/images/features/cosplay.avif",
    imageAlt: "Person som jobber med et kreativt prosjekt i verkstedet",
    icon: "fas fa-hammer",
  },
];

export default function Home() {
  return (
    <div className={styles.page} data-scroll-behavior="smooth">
      <Vipps fixed={true} />

      <section className={styles.heroSection}>
        <h1>DalaMakers</h1>
        <h2>Drøm. Prøv. Bygg. Inspirer.</h2>
      </section>

      <section className={styles.openHouseCta}>
        <div className={styles.ctaContent}>
          <div className={styles.ctaIcon}>
            <i className="fas fa-door-open" aria-hidden="true" />
          </div>
          <h2>Åpent Hus Hver Torsdag</h2>
          <p>
            Vil du se hva vi holder på med? Kom innom for en omvisning. Det er
            gratis og åpent for alle.
          </p>
          <div className={styles.ctaTime}>Torsdager kl. 18:00 – 21:00</div>
        </div>
      </section>

      <section className={`${styles.welcomeSection} ${styles.pageArticle}`}>
        <div className={styles.pageTitle}>
          <h1>Hva er et Makerspace?</h1>
        </div>
        <p className={styles.leadText}>
          Et makerspace er et felles verksted hvor du får tilgang til verktøy du
          kanskje ikke har plass eller råd til selv. Her kan du jobbe med
          prosjektene dine, lære nye teknikker, og møte andre som deler
          interessen for å lage ting.
        </p>
      </section>

      <section className={styles.featureShowcase}>
        <div className={styles.pageTitle}>
          <h1>Våre Fasiliteter</h1>
        </div>

        {features.map((feature) => (
          <div key={feature.title} className={styles.featureRow}>
            <div className={styles.featureImageWrapper}>
              <img
                className={styles.featureImage}
                src={feature.image}
                alt={feature.imageAlt}
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
            <div className={styles.featureText}>
              <div className={styles.featureIcon}>
                <i className={feature.icon} aria-hidden="true" />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <ul>
                {feature.bullets.map((bullet) => (
                  <li key={bullet}>
                    <i className="fas fa-check" /> {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section className={styles.joinCtaSection}>
        <div className={styles.ctaContent}>
          <h2>Klar til å Bli Medlem?</h2>
          <p>Bli med i fellesskapet og få 24/7 tilgang til verkstedet.</p>
          <Link href="/bli-medlem" className={styles.ctaButton}>
            Se Medlemskap og Priser
          </Link>
        </div>
      </section>

      <section className={styles.findUsSection}>
        <div className={styles.pageTitle}>
          <h1>Hvor du Finner Oss</h1>
        </div>
        <p className={styles.addressText}>
          <strong>Adresse:</strong> Nygata 12, 2380 Brumunddal. Inngang fra
          parkeringsplassen.
        </p>
        <ContactMap className={styles.map} />
      </section>
    </div>
  );
}
