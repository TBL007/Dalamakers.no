import styles from "../bli-medlem/page.module.css";

interface Plan {
  price: string;
  title: string;
  priceDesc: string;
  features: string[];
  popular?: boolean;
}

interface ComponentProps {
  plan: Plan;
  onClick: Function;
}

export default function MembershipPlan({ plan, onClick }: ComponentProps) {
  return (
    <article
      key={plan.title}
      className={`${styles.plan} ${plan.popular ? styles.popular : ""}`}
      style={{ cursor: "pointer" }}
      onClick={() => onClick()}
    >
      <div className={styles.planHeader}>
        <h2>{plan.title}</h2>
        <p className={styles.price}>
          {plan.price}
          <span>/måned</span>
        </p>
        <p className={styles.priceDesc}>{plan.priceDesc}</p>
      </div>
      <div className={styles.planFeatures}>
        <ul>
          {plan.features?.map((feature) => (
            <li key={feature}>
              <i className="fas fa-check" /> {feature}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
