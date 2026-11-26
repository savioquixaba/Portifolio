import { CONTACT_INFO } from "../data/portfolioData";
import styles from "./Footer.module.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <span className={styles.brand}>savioquixaba.dev</span>
          <p className={styles.copy}>
            © {currentYear} {CONTACT_INFO.name}. Sistemas sob medida, APIs e engenharia
            full-stack.
          </p>
        </div>

        <nav className={styles.links} aria-label="Links do rodapé">
          <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${CONTACT_INFO.email}`}>E-mail</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
