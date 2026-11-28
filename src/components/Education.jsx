
import { motion } from "motion/react";
import { education, activities } from "../data/portfolioData";

function Education() {
  return (
    <>
      <section className="section section-shell" id="education">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          EDUCATION
        </motion.div>

        <div className="education-list">
          {education.map((item, index) => (
            <motion.article
              className="education-item"
              key={item.qualification}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <span className="education-period">{item.period}</span>
              <div className="education-main">
                <h4>{item.qualification}</h4>
                <p className="education-institution">{item.institution}</p>
                <small className="education-location">{item.location}</small>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section section-shell" id="activities">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          EXTRA CURRICULAR ACTIVITIES
        </motion.div>

        <div className="activities-list">
          {activities.map((item, index) => (
            <motion.article
              className="activity-item"
              key={item.title + item.period}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <span>{item.period}</span>
              <h4>{item.title}</h4>
              <p>{item.organization}</p>
              {item.description && <small>{item.description}</small>}
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}

export default Education;
