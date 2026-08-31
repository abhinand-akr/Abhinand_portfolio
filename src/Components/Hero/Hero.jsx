import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const heroRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // =================================
      // HERO ENTRANCE ANIMATION
      // =================================

      const tl = gsap.timeline();

      tl.from(".hero-eyebrow", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(
          ".hero-title span",
          {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.4"
        )
        .from(
          ".hero-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          ".hero-actions",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .from(
          ".hero-corner",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.3"
        );

      // =================================
      // HERO SCROLL EXIT
      // =================================

      gsap.to(".hero-content", {
        y: -180,
        scale: 0.9,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Corner scroll indicator fades away
      gsap.to(".hero-corner", {
        opacity: 0,
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "30% top",
          scrub: true,
        },
      });

      // =================================
      // CURSOR GLOW
      // =================================

      const moveGlow = (event) => {
        if (!glowRef.current) return;

        gsap.to(glowRef.current, {
          x: event.clientX,
          y: event.clientY,
          duration: 0.8,
          ease: "power3.out",
        });
      };

      window.addEventListener("mousemove", moveGlow);

      // =================================
      // MAGNETIC BUTTONS
      // =================================

      const buttons =
        heroRef.current.querySelectorAll(".magnetic");

      const buttonCleanups = [];

      buttons.forEach((button) => {
        const moveButton = (event) => {
          const rect = button.getBoundingClientRect();

          const x =
            event.clientX -
            (rect.left + rect.width / 2);

          const y =
            event.clientY -
            (rect.top + rect.height / 2);

          gsap.to(button, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.3,
            ease: "power2.out",
          });
        };

        const resetButton = () => {
          gsap.to(button, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.4)",
          });
        };

        button.addEventListener(
          "mousemove",
          moveButton
        );

        button.addEventListener(
          "mouseleave",
          resetButton
        );

        buttonCleanups.push(() => {
          button.removeEventListener(
            "mousemove",
            moveButton
          );

          button.removeEventListener(
            "mouseleave",
            resetButton
          );
        });
      });

      // =================================
      // CLEANUP
      // =================================

      return () => {
        window.removeEventListener(
          "mousemove",
          moveGlow
        );

        buttonCleanups.forEach((cleanup) => cleanup());
      };
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero"
      id="home"
    >
      {/* Cursor glow */}

      <div
        ref={glowRef}
        className="cursor-glow"
      />

      {/* Background grid */}

      <div className="hero-grid" />

      {/* Main content */}

      <div className="hero-content">

        <p className="hero-eyebrow">
          FRONTEND DEVELOPER // MERN
        </p>

        <h1 className="hero-title">

          <span>
            BUILDING
          </span>

          <span>
            DIGITAL
          </span>

          <span className="hero-accent">
            EXPERIENCES.
          </span>

        </h1>

        <p className="hero-description">
          I design and develop modern, interactive
          web experiences focused on performance,
          usability and visual impact.
        </p>

        <div className="hero-actions">

          <a
            href="#projects"
            className="hero-button primary magnetic"
          >
            VIEW PROJECTS
          </a>

          <a
            href="#contact"
            className="hero-button secondary magnetic"
          >
            LET'S CONNECT
          </a>

        </div>

      </div>

      {/* Scroll indicator */}

      <div className="hero-corner">

        <span>
          SCROLL TO EXPLORE
        </span>

        <span className="scroll-line" />

      </div>

    </section>
  );
}

export default Hero;