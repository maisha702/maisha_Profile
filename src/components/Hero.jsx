
import { motion, useReducedMotion } from "motion/react";
import profileImage from "../assets/profile.jpg";
import { personalInfo } from "../data/portfolioData";

function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="hero section-shell" id="home">
      <div className="hero-content">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            HELLO, I'M MAISHA TABASSUM
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Building digital
            <br />
            experiences with
            <br />
            <span className="accent-word">purpose.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {personalInfo.introduction}
          </motion.p>

          <motion.div
            className="hero-socials"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <a href={personalInfo.github} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"
                />
              </svg>
              GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0h.01Z"
                />
              </svg>
              LinkedIn
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, scale: 0.9, rotate: 3 }
          }
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
            y: prefersReducedMotion ? 0 : [0, -6, 0]
          }}
          transition={{
            duration: 1,
            delay: 0.2,
            y: prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />

          <div className="hero-image-frame">
            <img
              src={profileImage}
              alt="Maisha Tabassum"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <div className="image-placeholder">
              <span>MT</span>
              <small>CREATIVE MIND. DEVELOPER.</small>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
