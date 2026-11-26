import { AUTHORITY_METRICS, STACK_CATEGORIES } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import styles from "./Authority.module.css";

function Authority() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      ref={ref}
      className={`section-block reveal ${styles.section}`}
      data-visible={isVisible}
      aria-label="Métricas de autoridade e stack técnica"
    >
      <div className="container">
        <div className={styles.metricsGrid}>
          {AUTHORITY_METRICS.map((metric) => (
            <article key={metric.label} className={styles.metricCard}>
              <span className={styles.metricValue}>{metric.value}</span>
              <h3 className={styles.metricLabel}>{metric.label}</h3>
              <p className={styles.metricDetail}>{metric.detail}</p>
            </article>
          ))}
        </div>

        <div className={styles.stackBlock}>
          <div className={styles.stackHeader}>
            <span className="section-eyebrow">Arsenal Técnico</span>
            <h2 className={styles.stackTitle}>
              Ferramentas escolhidas para previsibilidade em produção
            </h2>
          </div>

          <div className={styles.stackGrid}>
            {STACK_CATEGORIES.map((group) => (
              <div key={group.category} className={styles.stackCard}>
                <h3 className={styles.categoryName}>{group.category}</h3>
                <div className={styles.pillList}>
                  {group.items.map((item) => (
                    <span key={item} className={styles.pill}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Authority;
