
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { skillGroups, certifications } from "../data/portfolioData";

function Skills() {
  return (
    <section className="section section-shell" id="skills">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        SKILLS & CERTIFICATIONS
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-card"
            key={group.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <h3>{group.title}</h3>
            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}

        <motion.div
          className="skill-card certification-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: skillGroups.length * 0.1 }}
        >
          <div className="certification-heading">
            <h3>Certifications</h3>
          </div>
          <ul className="certification-list">
            {certifications.map((certification) => (
              <li key={certification.name}>
                <span className="certification-name">
                  {certification.name}
                  {certification.href ? (
                    <a
                      aria-label={`Open PDF for ${certification.name}`}
                      className="certification-link"
                      href={certification.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <ArrowUpRight aria-hidden="true" size={15} />
                    </a>
                  ) : (
                    <span className="certification-link" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
