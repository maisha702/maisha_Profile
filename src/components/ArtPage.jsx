import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import art1 from "../assets/art1.jpg";
import art2 from "../assets/art2.jpg";
import art3 from "../assets/art3.jpg";
import art4 from "../assets/art4.jpg";
import art5 from "../assets/art5.jpg";
import { artPage } from "../data/portfolioData";

const paintings = [
  { image: art1, title: "Flower Study", alt: "Pink and white flower painting" },
  { image: art2, title: "Sailing", alt: "Sailboat painting on blue water" },
  { image: art3, title: "Coastal Textures", alt: "Textured painting of blue sea and sand" },
  { image: art4, title: "Portrait Study", alt: "Portrait painting against a golden circle" },
  { image: art5, title: "Textured Bloom", alt: "Textured pink flower painting" }
];

const paintingsPerSlide = 3;
const paintingSlides = Array.from(
  { length: Math.ceil(paintings.length / paintingsPerSlide) },
  (_, index) =>
    paintings.slice(
      index * paintingsPerSlide,
      (index + 1) * paintingsPerSlide
    )
);

function ArtSocialIcon({ name }) {
  if (name === "Facebook") {
    return (
      <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.5 21v-7.3H16l.4-2.8h-2.9V9.1c0-.8.3-1.4 1.5-1.4h1.5V5.2c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V11H7.7v2.8h2.6V21h3.2z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      <rect height="18" rx="5" width="18" x="3" y="3" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ArtPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const dragStartX = useRef(null);
  const viewportRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 620px)");
    const updateIsMobile = () => setIsMobile(mediaQuery.matches);

    updateIsMobile();
    mediaQuery.addEventListener("change", updateIsMobile);
    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  const moveSlide = (direction) => {
    if (isMobile) {
      const nextIndex = Math.max(
        0,
        Math.min(mobileIndex + direction, paintings.length - 1)
      );
      const nextPainting =
        viewportRef.current?.querySelectorAll(".artwork-card")[nextIndex];

      nextPainting?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start"
      });
      setMobileIndex(nextIndex);
      return;
    }

    setCurrentSlide((slide) =>
      Math.max(0, Math.min(slide + direction, paintingSlides.length - 1))
    );
  };

  const handlePointerDown = (event) => {
    if (isMobile) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    if (isMobile) return;
    if (dragStartX.current === null) return;

    const distance = event.clientX - dragStartX.current;
    dragStartX.current = null;

    if (Math.abs(distance) > 50) {
      moveSlide(distance < 0 ? 1 : -1);
    }
  };

  const handlePointerCancel = () => {
    dragStartX.current = null;
  };

  const handleMobileScroll = () => {
    if (!isMobile || !viewportRef.current) return;
    const viewport = viewportRef.current;
    const firstCard = viewport.querySelector(".artwork-card");
    if (!firstCard) return;

    const track = viewport.querySelector(".art-slider-track");
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const cardStep = firstCard.getBoundingClientRect().width + gap;
    setMobileIndex(Math.round(viewport.scrollLeft / cardStep));
  };

  return (
    <section className="section section-shell art-section" id="art">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        CREATIVE WORK
      </motion.div>

      <div className="art-intro">
        <div>
          <p className="eyebrow">MY ART PAGE</p>
          <h2 className="art-title">{artPage.name}</h2>
        </div>
        <div className="art-intro-details">
          <p>{artPage.description}</p>
          <div className="art-socials">
            {artPage.socials.map((social) => (
              <a
                className="art-social-link"
                href={social.url}
                key={social.name}
                rel="noreferrer"
                target="_blank"
              >
                <ArtSocialIcon name={social.name} />
                <span>{social.name}</span>
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="art-slider">
        <div className="art-slider-row">
          <button
            aria-label="Previous paintings"
            className="art-slider-arrow"
            disabled={isMobile ? mobileIndex === 0 : currentSlide === 0}
            onClick={() => moveSlide(-1)}
            type="button"
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <div
            className="art-slider-viewport"
            onScroll={handleMobileScroll}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            ref={viewportRef}
          >
            <div
              className="art-slider-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {paintingSlides.map((slide, slideIndex) => (
                <div
                  aria-hidden={!isMobile && currentSlide !== slideIndex}
                  className="art-gallery-slide"
                  key={slideIndex}
                >
                  {slide.map((painting, index) => (
                    <motion.figure
                      className="artwork-card"
                      key={painting.title}
                      initial={{ opacity: 0, y: 20, scale: 0.98 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                    >
                      <img
                        src={painting.image}
                        alt={painting.alt}
                        loading="lazy"
                        draggable="false"
                      />
                    </motion.figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <button
            aria-label="Next paintings"
            className="art-slider-arrow"
            disabled={
              isMobile
                ? mobileIndex === paintings.length - 1
                : currentSlide === paintingSlides.length - 1
            }
            onClick={() => moveSlide(1)}
            type="button"
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default ArtPage;
