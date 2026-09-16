import styles from "../bli-medlem/page.module.css";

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

interface ComponentProps {
  plan: Plan;
}

export default function MembershipPlan({ plan }: ComponentProps) {
  return (
    <article
      key={plan.id}
      className={`${styles.plan} ${/* plan.popular ? styles.popular : ""*/ ""}`}
      style={{ cursor: "pointer" }}
      onClick={() => window.open(plan.checkoutUrl)}
    >
      <div className={styles.planHeader}>
        <h2>{plan.name}</h2>
        <p className={styles.price}>
          {plan.price}
          <span>{plan.renewal}</span>
        </p>
        <p className={styles.priceDesc}>{plan.description}</p>
      </div>
      <div className={styles.planFeatures}>
        {/*<ul>
          {plan.features?.map((feature) => (
            <li key={feature}>
              <i className="fas fa-check" /> {feature}
            </li>
          ))}
        </ul>*/}
      </div>
    </article>
  );
}
