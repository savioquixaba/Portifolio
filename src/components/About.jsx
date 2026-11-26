import { useReveal } from "../hooks/useReveal";
import styles from "./About.module.css";

function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className="section-block reveal"
      data-visible={isVisible}
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.photoColumn}>
          <div className={styles.photoFrame}>
            <img
              src="/perfil.jpg"
              alt="Foto de Sávio Quixaba, Engenheiro de Software Full-Stack"
              className={styles.photo}
              loading="lazy"
            />
          </div>
          <div className={styles.photoCaption}>
            <span className={styles.captionDot} aria-hidden="true" />
            <span>João Pessoa, PB · Remoto para todo o Brasil</span>
          </div>
        </div>

        <div className={styles.textColumn}>
          <span className="section-eyebrow">Sobre Mim</span>
          <h2 className="section-heading">
            Engenharia moldada por quem já viveu o sistema em produção
          </h2>

          <div className={styles.paragraphs}>
            <p>
              Antes de focar em arquitetura de software, passei mais de quatro anos na linha
              de frente de suporte e operação de TI. Isso mudou completamente a forma como
              escrevo código: sei exatamente o custo de uma tela confusa, de uma API sem
              tratamento de erro ou de um processo que depende de planilhas paralelas.
            </p>
            <p>
              Hoje uno essa visão prática de operação ao desenvolvimento Full-Stack com{" "}
              <strong>Java (Spring Boot)</strong>, <strong>TypeScript (React / Next.js)</strong>,{" "}
              <strong>PostgreSQL</strong> e <strong>Docker</strong>. Construo sistemas
              previsíveis, fáceis de manter e documentados desde o primeiro dia.
            </p>
            <p>
              Quando fecho um projeto freelancer, você não recebe apenas código: recebe
              clareza nas decisões técnicas, entregas incrementais e um produto pensado para
              durar nas mãos da sua equipe.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
