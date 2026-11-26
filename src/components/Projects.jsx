import { ArrowUpRight, FolderGit2, Globe, ImageIcon, Lock } from "lucide-react";
import { CASE_STUDIES, OTHER_GITHUB_PROJECTS } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { GitHubIcon } from "./SocialIcons";
import styles from "./Projects.module.css";

function Projects() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="projects"
      ref={ref}
      className={`section-block reveal`}
      data-visible={isVisible}
    >
      <div className="container">
        <div className={styles.header}>
          <span className="section-eyebrow">Estudos de Caso</span>
          <h2 className="section-heading">
            Projetos pensados para resolver gargalos reais
          </h2>
          <p className="section-lead">
            Cada entrega parte de um problema operacional concreto, passa por escolhas
            técnicas conscientes e termina com impacto mensurável para quem usa.
          </p>
        </div>

        <div className={styles.caseList}>
          {CASE_STUDIES.map((project) => (
            <article key={project.id} className={styles.caseCard}>
              <div className={styles.mediaColumn}>
                {project.image ? (
                  <div className={styles.imageFrame}>
                    <img
                      src={project.image}
                      alt={`Prévia do projeto ${project.title}`}
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div
                    className={styles.placeholderFrame}
                    data-tone={project.statusTone}
                  >
                    <div className={styles.placeholderGrid} aria-hidden="true" />
                    <div className={styles.placeholderContent}>
                      <span className={styles.placeholderIcon}>
                        {project.statusTone === "emerald" ? (
                          <Lock size={20} />
                        ) : (
                          <ImageIcon size={20} />
                        )}
                      </span>
                      <strong className={styles.placeholderTitle}>
                        {project.placeholderTitle}
                      </strong>
                      <p className={styles.placeholderHint}>
                        {project.placeholderHint}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.contentColumn}>
                <div className={styles.metaRow}>
                  <span className={styles.badge}>{project.badge}</span>
                  <span
                    className={styles.statusTag}
                    data-tone={project.statusTone}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectSummary}>{project.summary}</p>

                <dl className={styles.caseGrid}>
                  <div className={styles.caseStep}>
                    <dt>Problema</dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div className={styles.caseStep}>
                    <dt>Processo & Decisões</dt>
                    <dd>{project.process}</dd>
                  </div>
                  <div className={styles.caseStep}>
                    <dt>Resultado / Impacto</dt>
                    <dd>{project.result}</dd>
                  </div>
                </dl>

                <div className={styles.footerRow}>
                  <div className={styles.stackTags}>
                    {project.stack.map((tech) => (
                      <span key={tech} className={styles.techTag}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className={styles.links}>
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.linkButton}
                      >
                        <GitHubIcon size={15} />
                        <span>Código</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.linkButton} ${styles.linkButtonPrimary}`}
                      >
                        <Globe size={15} aria-hidden="true" />
                        <span>Acessar Demo</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.moreBlock}>
          <div className={styles.moreHeader}>
            <div className={styles.moreTitleGroup}>
              <FolderGit2 size={18} aria-hidden="true" />
              <h3>Mais no GitHub</h3>
            </div>
            <a
              href="https://github.com/savioquixaba?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.moreAllLink}
            >
              <span>Explorar +30 repositórios</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.moreGrid}>
            {OTHER_GITHUB_PROJECTS.map((item) => (
              <a
                key={item.title}
                href={item.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.moreCard}
              >
                <div className={styles.moreCardTop}>
                  <span className={styles.moreTag}>{item.tag}</span>
                  <ArrowUpRight size={16} className={styles.moreArrow} aria-hidden="true" />
                </div>
                <h4 className={styles.moreCardTitle}>{item.title}</h4>
                <p className={styles.moreCardDesc}>{item.description}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
