"use client";
import Link from "next/link";
import styles from "./page.module.css";
import { useEffect, useRef } from "react";
import Vipps from "../components/vipps";
import MembershipPlan from "../components/membershipPlan";

const plans = [
  {
    title: "Maker Introduksjon",
    price: "250 kr",
    priceDesc: "Kun for første måned",
    features: [
      "Perfekt for å prøve oss!",
      "Full 24/7 tilgang",
      "Tilgang til alle verktøy",
      "50% rabatt",
    ],
  },
  {
    title: "Maker Hobby (1 mnd)",
    price: "500 kr",
    priceDesc: "Betal månedlig",
    features: [
      "Full 24/7 tilgang",
      "Reservering av maskiner",
      "Tilgang til medlemskurs",
    ],
  },
  {
    title: "Maker Hobby (6 mnd)",
    price: "450 kr",
    priceDesc: "Spar 300 kr totalt",
    features: ["Full 24/7 tilgang", "Reservering av maskiner", "10% rabatt"],
    popular: true,
  },
  {
    title: "Maker Hobby (12 mnd)",
    price: "400 kr",
    priceDesc: "Beste verdi! Spar 1200 kr.",
    features: ["Full 24/7 tilgang", "Reservering av maskiner", "20% rabatt"],
  },
  {
    title: "Maker Student",
    price: "250 kr",
    priceDesc: "Kun for studenter",
    features: [
      "For studenter med lidenskap",
      "Full 24/7 tilgang",
      "Reservering av maskiner",
      "Samme pris som intro!",
    ],
  },
  {
    title: "Maker Familie",
    price: "750 kr",
    priceDesc: "For hele familien",
    features: [
      "Ta med familien på eventyr",
      "Full 24/7 tilgang",
      "Reservering av maskiner",
      "Skap minner sammen",
    ],
  },
];

export default function BliMedlemPage() {
  const signup = useRef<HTMLElement | null>(null);

  const scrolling = () => {
    if (signup.current) {
      signup.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const hash = window.location.hash;
    if (hash === "#vipps-betaling") {
      setTimeout(() => {
        if (signup.current) {
          signup.current.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 50);
    }
  }, []);

  return (
    <main className={styles.bliMedlemPage}>
      <section className={styles.pageTitle}>
        <h1>Bli Medlem</h1>
      </section>

      <section className={styles.membershipPlans}>
        {plans.map((plan, i) => (
          <MembershipPlan plan={plan} key={i} onClick={scrolling} />
        ))}
      </section>

      <section className={styles.howToJoin} ref={signup}>
        <h2>Hva venter du på?</h2>
        <div className={styles.steps}>
          <div className={styles.step}>
            <div className={styles.stepIcon}>
              <i className="fas fa-door-open" />
            </div>
            <h3>1. Møt opp</h3>
            <p>
              Vi er her på torsdager mellom 18-21. Passer det dårlig? Flere av
              oss er her utenom torsdager, er lyset på bank på. Du kan også
              sende oss en <a href="mailto:post@dalamakers.no">e-post</a> for å
              avtale en tid som passer. Eller sende oss en melding på messenger.
            </p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepIcon}>
              <i className="fas fa-file-signature" />
            </div>
            <h3>2. Les en skummel kontrakt</h3>
            <p>
              En av oss jager deg rundt makerspacet med{" "}
              <a href="/files/Medlemsavtale.pdf" download>
                medlemsavtalen
              </a>
              .
            </p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepIcon}>
              <i className="fas fa-mobile-alt" />
            </div>
            <h3>3. Betaling via Vipps</h3>
            <p>
              Vipps medlemsavgiften to <strong>509204</strong>. Merk betalingen
              med navnet ditt.
            </p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepIcon}>
              <i className="fas fa-key" />
            </div>
            <h3>4. Ferdig</h3>
            <p>
              Har du ikke blitt skremt bort enda, blir du registrert i app, og
              med den vil du ha tilgang til makerspacet 24/7.
            </p>
          </div>
        </div>

        <Vipps fixed={false} />
      </section>
    </main>
  );
}
