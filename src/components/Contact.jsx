
import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

function Contact() {
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}`;

  return (
    <section className="contact-section section-shell" id="contact">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        GET IN TOUCH
      </motion.div>

      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="eyebrow">HAVE A PROJECT OR AN IDEA?</p>
        <h2>
          Let’s make
          <br />
          something <span className="serif-accent">great.</span>
        </h2>

        <div className="contact-socials">
          <a
            className="contact-social-link"
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-social-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.2 8.3H2.1V21h3.1V8.3ZM3.65 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM21.9 13.7c0-3.8-2-5.6-4.7-5.6-2.2 0-3.2 1.2-3.7 2V8.3h-3.1V21h3.1v-6.3c0-1.7.3-3.4 2.5-3.4 2.2 0 2.2 2 2.2 3.5V21h3.2l.5-7.3Z" />
              </svg>
            </span>
            <span className="contact-social-copy">
              <strong>LinkedIn</strong>
              <small>Connect with me professionally</small>
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            className="contact-social-link"
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-social-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.4-1.33-1.77-1.33-1.77-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.54-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
              </svg>
            </span>
            <span className="contact-social-copy">
              <strong>GitHub</strong>
              <small>Explore my projects and code</small>
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            className="contact-social-link"
            href={gmailComposeUrl}
            rel="noreferrer"
            target="_blank"
          >
            <span className="contact-social-icon">
              <Mail aria-hidden="true" size={18} />
            </span>
            <span className="contact-social-copy">
              <strong>Email</strong>
              <small>{personalInfo.email}</small>
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;
