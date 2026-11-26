import { Database, LayoutDashboard, Rocket, Workflow, Check } from "lucide-react";
import { SERVICES } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import styles from "./Services.module.css";

const ICON_MAP = {
  LayoutDashboard,
  Workflow,
  Rocket,
  Database,
};

function Services() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="services"
      ref={ref}
      className="section-block reveal"
      data-visible={isVisible}
    >
      <div className="container">
        <div className={styles.header}>
          <span className="section-eyebrow">Serviços</span>
          <h2 className="section-heading">
            Como posso ajudar o seu negócio agora
          </h2>
          <p className="section-lead">
            Atuo desde a arquitetura do backend e modelagem de dados até a entrega da
            interface final, com escopo claro e comunicação direta.
          </p>
        </div>

        <div className={styles.bentoGrid}>
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.icon] || LayoutDashboard;
            return (
              <article key={service.id} className={styles.card}>
                <div className={styles.iconBox} aria-hidden="true">
                  <IconComponent size={20} />
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.description}</p>
                <ul className={styles.highlights}>
                  {service.highlights.map((point) => (
                    <li key={point}>
                      <Check size={14} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
