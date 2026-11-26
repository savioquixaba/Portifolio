import { EXPERIENCES } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import styles from "./Experience.module.css";

function Experience() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="experience"
      ref={ref}
      className="section-block reveal"
      data-visible={isVisible}
    >
      <div className="container">
        <div className={styles.header}>
          <span className="section-eyebrow">Trajetória</span>
          <h2 className="section-heading">Experiência Profissional</h2>
          <p className="section-lead">
            Minha base foi formada no desenvolvimento e também no suporte e na operação de TI.
            Isso ajuda a construir soluções mais maduras e próximas da realidade de quem usa.
          </p>
        </div>

        <div className={styles.timeline}>
          {EXPERIENCES.map((exp) => (
            <article key={`${exp.period}-${exp.role}`} className={styles.item}>
              <span className={styles.period}>{exp.period}</span>

              <div className={styles.rail} aria-hidden="true">
                <span className={styles.dot} />
                <span className={styles.line} />
              </div>

              <div className={styles.card}>
                <h3 className={styles.role}>
                  {exp.role} <span className={styles.separator}>·</span>{" "}
                  <span className={styles.company}>{exp.company}</span>
                </h3>
                <p className={styles.description}>{exp.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
