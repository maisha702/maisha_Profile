
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Art", "#art"],
  ["Skills", "#skills"],
  ["Contact", "#contact"]
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sections = links
      .map(([, href]) => document.getElementById(href.slice(1)))
      .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top
          )[0];

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar">
      <a className="navbar-logo" href="#home" onClick={closeMenu}>
        Maisha Tabassum<span>.</span>
      </a>

      <nav
        className={menuOpen ? "nav-links open" : "nav-links"}
        id="site-navigation"
      >
        {links.map(([label, href]) => (
          <a
            className={activeSection === href.slice(1) ? "active" : undefined}
            href={href}
            key={label}
            onClick={() => {
              setActiveSection(href.slice(1));
              closeMenu();
            }}
          >
            {label}
          </a>
        ))}
      </nav>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-controls="site-navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export default Navbar;
