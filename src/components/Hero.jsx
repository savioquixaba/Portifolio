import { ArrowRight, Code2, Layers, ShieldCheck, Terminal } from "lucide-react";
import { HERO_SNAPSHOT } from "../data/portfolioData";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <div className={styles.kicker}>
            <Terminal size={14} aria-hidden="true" />
            <span>Engenharia de Software Full-Stack · Freelancer</span>
          </div>

          <h1 className={styles.title}>
            Sistemas sob medida e APIs sólidas para tirar sua operação{" "}
            <span className={styles.titleAccent}>das planilhas e do improviso.</span>
          </h1>

          <p className={styles.subtitle}>
            Sou <strong>Sávio Quixaba</strong>. Projeto e construo aplicações web completas,
            integrações RESTful documentadas e automações em Java e TypeScript com foco em
            confiabilidade, clareza de negócio e entrega previsível.
          </p>

          <div className={styles.ctaGroup}>
            <a href="#contact" className={styles.primaryCta}>
              <span>Conversar sobre um projeto</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#projects" className={styles.secondaryCta}>
              <span>Ver estudos de caso</span>
            </a>
          </div>

          <div className={styles.trustRow}>
            <span>
              <ShieldCheck size={15} aria-hidden="true" />
              Código limpo, tipado e documentado
            </span>
            <span>
              <Layers size={15} aria-hidden="true" />
              Do banco de dados à interface final
            </span>
          </div>
        </div>

        <aside className={styles.snapshotCard} aria-label="Resumo técnico">
          <div className={styles.snapshotHeader}>
            <div className={styles.windowDots} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className={styles.fileName}>{HERO_SNAPSHOT.fileLabel}</span>
            <span className={styles.liveBadge}>online</span>
          </div>

          <div className={styles.snapshotBody}>
            <div className={styles.snapshotRow}>
              <span className={styles.rowLabel}>Disponibilidade</span>
              <span className={styles.rowStatus}>
                <span className={styles.pulseDot} aria-hidden="true" />
                {HERO_SNAPSHOT.status}
              </span>
            </div>

            <div className={styles.divider} />

            <div className={styles.block}>
              <span className={styles.blockTitle}>
                <Code2 size={14} aria-hidden="true" />
                Stack Principal
              </span>
              <ul className={styles.monoList}>
                {HERO_SNAPSHOT.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.divider} />

            <div className={styles.block}>
              <span className={styles.blockTitle}>O que entrego</span>
              <ul className={styles.deliverableList}>
                {HERO_SNAPSHOT.deliverables.map((item) => (
                  <li key={item}>
                    <span className={styles.checkMark} aria-hidden="true">
                      →
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Hero;
