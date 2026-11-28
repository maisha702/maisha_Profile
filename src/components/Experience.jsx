
import { motion } from "motion/react";
import { experiences } from "../data/portfolioData";

function Experience() {
  return (
    <section className="section section-shell" id="experience">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        EXPERIENCE
      </motion.div>

      <p className="section-intro experience-intro">
        My professional journey across software development and creative
        entrepreneurship.
      </p>

      <div className="experience-list">
        {experiences.map((item, index) => (
          <motion.article
            className="experience-item"
            key={item.company + item.role}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="experience-main">
              <div className="experience-meta">
                <span>{item.type}</span>
                <span>{item.period}</span>
              </div>
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <ul>
                {item.description.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
