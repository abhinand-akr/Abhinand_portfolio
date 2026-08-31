import { useEffect, useState } from "react";
import gsap from "gsap";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLinkClick = (id) => {
    setMenuOpen(false);

    const element = document.querySelector(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const handleMouseEnter = (event) => {
    gsap.to(event.currentTarget, {
      y: -3,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (event) => {
    gsap.to(event.currentTarget, {
      y: 0,
      duration: 0.35,
      ease: "power2.out",
    });
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>

      <button
        className="navbar-logo"
        onClick={() => handleLinkClick("#home")}
      >
        AKR
      </button>

      <div className={`navbar-links ${menuOpen ? "open" : ""}`}>

        <button
          onClick={() => handleLinkClick("#about")}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          ABOUT
        </button>

        <button
          onClick={() => handleLinkClick("#skills")}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          SKILLS
        </button>

        <button
          onClick={() => handleLinkClick("#projects")}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          PROJECTS
        </button>

        <button
          onClick={() => handleLinkClick("#contact")}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          CONTACT
        </button>

      </div>

      <button
        className={`navbar-menu ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        <span />
        <span />
      </button>

    </nav>
  );
}

export default Navbar;