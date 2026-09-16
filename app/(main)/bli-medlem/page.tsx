"use client";
import Link from "next/link";
import styles from "./page.module.css";
import { useEffect, useRef, useState } from "react";
import Vipps from "../components/vipps";
import MembershipPlan from "../components/membershipPlan";

interface Plan {
  id: string;
  name: string;
  description: string;
  priceOre: number;
  price: string;
  summary: string;
  renewal: string;
  durationDays: number;
  visitCount: number | null;
  purchaseOnce: boolean;
  checkoutUrl: string;
}
export default function BliMedlemPage() {
  const signup = useRef<HTMLElement | null>(null);
  const [plans, setPlans] = useState<Array<Plan>>(defaultPlans);

  /*useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await fetch(
          "https://www.memberkey.no/api/catalog/dalamakers/packages",
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        setPlans(data.packages);
      } catch (error) {
        console.error("Failed to fetch plans:", error);
      }
    };
    fetchPlans();
  }, []);*/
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
        {plans &&
          plans.map((plan) => <MembershipPlan plan={plan} key={plan.id} />)}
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
              <Link href={"/kontrakt"}> Medlemsavtalen</Link>.
            </p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepIcon}>
              <i className="fas fa-mobile-alt" />
            </div>
            <h3>3. Betaling via Vipps</h3>
            <p>
              Vipps medlemsavgiften til <strong>509204</strong>. Merk betalingen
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

const defaultPlans = [
  {
    id: "pkg_dala_intro",
    name: "Maker introduksjon",
    description: "Første måned, kun én gang. Deretter Maker hobby.",
    priceOre: 25000,
    price: "250 kr",
    summary: "30 dager",
    renewal: "per 30 dager",
    durationDays: 30,
    visitCount: null,
    purchaseOnce: true,
    checkoutUrl: "https://www.memberkey.no/dalamakers/pakke/pkg_dala_intro",
  },
  {
    id: "pkg_dala_hobby",
    name: "Maker hobby",
    description: "Månedlig medlemskap med 24/7-tilgang og reservasjonsrett.",
    priceOre: 50000,
    price: "500 kr",
    summary: "30 dager",
    renewal: "per 30 dager",
    durationDays: 30,
    visitCount: null,
    purchaseOnce: false,
    checkoutUrl: "https://www.memberkey.no/dalamakers/pakke/pkg_dala_hobby",
  },
  {
    id: "pkg_dala_year",
    name: "Maker hobby år",
    description: "Ett år. Samme tilgang, lavere pris per måned.",
    priceOre: 480000,
    price: "4 800 kr",
    summary: "365 dager",
    renewal: "per år",
    durationDays: 365,
    visitCount: null,
    purchaseOnce: false,
    checkoutUrl: "https://www.memberkey.no/dalamakers/pakke/pkg_dala_year",
  },
  {
    id: "pkg_dala_student",
    name: "Maker student",
    description: "Månedlig medlemskap for studenter.",
    priceOre: 25000,
    price: "250 kr",
    summary: "30 dager",
    renewal: "per 30 dager",
    durationDays: 30,
    visitCount: null,
    purchaseOnce: false,
    checkoutUrl: "https://www.memberkey.no/dalamakers/pakke/pkg_dala_student",
  },
  {
    id: "pkg_dala_family",
    name: "Maker familie",
    description: "Månedlig medlemskap for hele familien.",
    priceOre: 75000,
    price: "750 kr",
    summary: "30 dager",
    renewal: "per 30 dager",
    durationDays: 30,
    visitCount: null,
    purchaseOnce: false,
    checkoutUrl: "https://www.memberkey.no/dalamakers/pakke/pkg_dala_family",
  },
];
