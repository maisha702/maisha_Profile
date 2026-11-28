
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

function About() {
  return (
    <section className="section section-shell" id="about">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        ABOUT ME
      </motion.div>

      <div className="about-layout">
        <motion.h2
          className="section-title about-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          A little bit of
          <br />
          <span className="serif-accent">curiosity.</span>
          <br />
          A lot of ambition.
        </motion.h2>

        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p>{personalInfo.about}</p>
          <a
            className="text-link"
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            More about me <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
