import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import styles from "./Contact.module.css";

function Contact() {
  const { ref, isVisible } = useReveal();
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = setTimeout(() => {
        setCopied(false);
        copyTimeoutRef.current = null;
      }, 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="section-block reveal"
      data-visible={isVisible}
    >
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.copyColumn}>
            <span className="section-eyebrow">Próximo Passo</span>
            <h2 className={styles.title}>
              Tem um sistema para tirar do papel ou uma operação para automatizar?
            </h2>
            <p className={styles.subtitle}>
              Me conte o contexto do seu projeto. Respondo com clareza sobre escopo,
              arquitetura recomendada e prazo estimado.
            </p>

            <div className={styles.primaryActions}>
              <a
                href={CONTACT_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappButton}
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.copyButton}
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>E-mail copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    <span>Copiar {CONTACT_INFO.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className={styles.channelsColumn}>
            <span className={styles.channelsLabel}>Canais diretos</span>

            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className={styles.channelCard}
            >
              <span className={styles.channelIcon}>
                <Mail size={18} aria-hidden="true" />
              </span>
              <div className={styles.channelText}>
                <strong>E-mail</strong>
                <span>{CONTACT_INFO.email}</span>
              </div>
              <ArrowUpRight size={16} className={styles.channelArrow} aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channelCard}
            >
              <span className={styles.channelIcon}>
                <LinkedInIcon />
              </span>
              <div className={styles.channelText}>
                <strong>LinkedIn</strong>
                <span>/in/savioquixaba</span>
              </div>
              <ArrowUpRight size={16} className={styles.channelArrow} aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channelCard}
            >
              <span className={styles.channelIcon}>
                <GitHubIcon />
              </span>
              <div className={styles.channelText}>
                <strong>GitHub</strong>
                <span>/savioquixaba</span>
              </div>
              <ArrowUpRight size={16} className={styles.channelArrow} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
