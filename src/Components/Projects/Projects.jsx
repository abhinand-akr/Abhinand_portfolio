import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {

    // ================================
    // MAGNETIC PROJECT LINKS
    // ================================

    const projectLinks =
      sectionRef.current?.querySelectorAll(".project-link");

    const magneticCleanup = [];

    projectLinks?.forEach((link) => {
      const handleMove = (event) => {
        const rect = link.getBoundingClientRect();

        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);

        gsap.to(link, {
          x: x * 0.15,
          y: y * 0.15,
          duration: 0.4,
          ease: "power3.out",
        });
      };

      const handleLeave = () => {
        gsap.to(link, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.4)",
        });
      };

      link.addEventListener("mousemove", handleMove);
      link.addEventListener("mouseleave", handleLeave);

      magneticCleanup.push(() => {
        link.removeEventListener("mousemove", handleMove);
        link.removeEventListener("mouseleave", handleLeave);
      });
    });
    const ctx = gsap.context(() => {
      // ================================
      // PROJECT HEADINGS
      // ================================

      gsap.utils.toArray(".project-label").forEach((label) => {
        gsap.from(label, {
          scrollTrigger: {
            trigger: label,
            start: "top 80%",
          },
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });

      gsap.utils
        .toArray(".project-title-line")
        .forEach((title) => {
          gsap.from(title, {
            scrollTrigger: {
              trigger: title,
              start: "top 80%",
            },
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
          });
        });

      // ================================
      // VIDEO EXPANSION
      // ================================

      gsap.utils
        .toArray(".project-video-wrapper")
        .forEach((video) => {
          gsap.fromTo(
            video,
            {
              width: "72%",
              borderRadius: "20px",
            },
            {
              width: "92%",
              borderRadius: "4px",
              ease: "none",
              scrollTrigger: {
                trigger: video,
                start: "top 85%",
                end: "top 25%",
                scrub: 1,
              },
            }
          );
        });

      // ================================
      // PROJECT INFO REVEAL
      // ================================

      gsap.utils.toArray(".project-info").forEach((info) => {
        gsap.from(info, {
          scrollTrigger: {
            trigger: info,
            start: "top 80%",
          },
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        });
      });

      // ================================
      // CINEMATIC PROJECTS REVEAL
      // ================================

      gsap.from(".projects-inner", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          end: "top 40%",
          scrub: 1,
        },
        y: 80,
        opacity: 0.65,
        scale: 0.97,
        ease: "none",
      });

      // ================================
      // PROJECT 02 DIVIDER
      // ================================

      gsap.from(".project-divider", {
        scrollTrigger: {
          trigger: ".project-divider",
          start: "top 85%",
        },
        scaleX: 0,
        transformOrigin: "left",
        duration: 1.2,
        ease: "power3.inOut",
      });
    }, sectionRef);

    // ================================
    // VIDEO CURSORS
    // ================================

    const videoWrappers =
      sectionRef.current?.querySelectorAll(
        ".project-video-wrapper"
      );

    const cleanupFunctions = [];

    videoWrappers?.forEach((wrapper) => {
      const cursor = wrapper.querySelector(".video-cursor");

      if (!cursor) return;

      const handleMouseMove = (event) => {
        const rect = wrapper.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        gsap.to(cursor, {
          x: x - 35,
          y: y - 35,
          duration: 0.35,
          ease: "power3.out",
        });
      };

      const handleEnter = () => {
        gsap.to(cursor, {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: "power3.out",
        });
      };

      const handleLeave = () => {
        gsap.to(cursor, {
          opacity: 0,
          scale: 0.5,
          duration: 0.3,
          ease: "power3.out",
        });
      };

      wrapper.addEventListener(
        "mousemove",
        handleMouseMove
      );

      wrapper.addEventListener(
        "mouseenter",
        handleEnter
      );

      wrapper.addEventListener(
        "mouseleave",
        handleLeave
      );

      cleanupFunctions.push(() => {
        wrapper.removeEventListener(
          "mousemove",
          handleMouseMove
        );

        wrapper.removeEventListener(
          "mouseenter",
          handleEnter
        );

        wrapper.removeEventListener(
          "mouseleave",
          handleLeave
        );
      });
    });

    return () => {
      cleanupFunctions.forEach((cleanup) => cleanup());
      magneticCleanup.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="projects"
      id="projects"
    >
      <div className="projects-inner">

        {/* =================================
            PROJECT 01 — CUE CLUB
        ================================= */}

        <div className="project-label">
          <span>03</span>
          PROJECTS
        </div>

        <div className="project-title">
          <div className="project-title-line">
            FEATURED WORK
          </div>
        </div>

        <div className="project-video-section">
          <div className="project-video-wrapper">

            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="project-video"
              src="/Videos/cue-club.mp4"
            />

            <div className="video-vignette" />

            <div className="video-cursor">
              <span>VIEW</span>
            </div>

            <div className="video-overlay">
              <span>01 / 02</span>
            </div>

          </div>
        </div>

        <div className="project-info">

          <div>
            <span className="info-label">
              FEATURED PROJECT
            </span>

            <h3>THE CUE CLUB</h3>

            <p>
              An immersive 3D digital experience for
              Cue Club Coventry, combining interactive
              environments, cinematic motion, physics
              and atmospheric storytelling.
            </p>
          </div>

          <div className="project-links">

            <a
              href="https://cue-club-coventry-phi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              LIVE DEMO ↗
            </a>

            <a
              href="https://github.com/abhinand-akr/cue-club-coventry"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              GITHUB ↗
            </a>

          </div>

        </div>

        {/* =================================
            DIVIDER
        ================================= */}

        <div className="project-divider">
          <span>02</span>
          <div />
          <span>NEXT PROJECT</span>
        </div>

        {/* =================================
            PROJECT 02 — ENGLISH GURU
        ================================= */}

        <div className="project-two">

          <div className="project-label">
            <span>04</span>
            FULL-STACK PROJECT
          </div>

          <div className="project-title">
            <div className="project-title-line">
              ENGLISH GURU
            </div>
          </div>

          <div className="project-two-intro">
            <p>
              A modern learning platform designed
              to make English learning more accessible,
              interactive and engaging.
            </p>
          </div>

          <div className="project-video-section project-two-video">

            <div className="project-video-wrapper">

              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="project-video"
                src="/Videos/eng-guru.mp4"
              />

              <div className="video-vignette" />

              <div className="video-cursor">
                <span>VIEW</span>
              </div>

              <div className="video-overlay">
                <span>02 / 02</span>
              </div>

            </div>

          </div>

          <div className="project-info english-guru-info">

            <div className="english-guru-heading">
              <span className="info-label">
                FULL-STACK APPLICATION
              </span>

              <div className="project-number-large">
                02
              </div>

              <h3>ENGLISH GURU</h3>

              <p>
                An interactive English learning platform
                built to provide users with a modern
                digital environment for improving their
                language skills.
              </p>
            </div>

            <div className="english-guru-details">

              <div className="technology-block">
                <span className="info-label">
                  TECHNOLOGY
                </span>

                <div className="tech-list">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>Express</span>
                  <span>MongoDB</span>
                  <span>JavaScript</span>
                </div>
              </div>

              <div className="project-links">

                <a
                  href="https://english-guru-seven.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  LIVE DEMO ↗
                </a>

                <a
                  href="https://github.com/abhinand-akr/english-guru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  GITHUB ↗
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;