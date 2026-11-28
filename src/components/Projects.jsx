
import { motion } from "motion/react";
import { ArrowUpRight, CodeXml } from "lucide-react";
import { projects } from "../data/portfolioData";

function Projects() {
  return (
    <section className="section section-shell projects-section" id="projects">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        PROJECTS
      </motion.div>

      <div className="section-heading-row">
        <h2 className="section-title">
          Things I’ve
          <br />
          <span className="serif-accent">worked on.</span>
        </h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card ${project.featured ? "featured" : ""}`}
            key={project.number}
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <div className="project-card-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">{project.category}</span>
            </div>

            <div className="project-art">
              <span className="project-art-symbol">
                {project.category === "Machine Learning" ? "◎" :
                  project.category === "Shopify Development" ? "✳" : "↗"}
              </span>
              <span className="project-art-name">{project.title}</span>
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              {project.metric && (
                <div className="project-metric">{project.metric}</div>
              )}

              <div className="project-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                className="project-link"
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} on GitHub`}
              >
                <CodeXml size={17} /> View on GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
