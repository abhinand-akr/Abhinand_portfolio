import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-label", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".contact-title-line", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 120,
        opacity: 0,
        duration: 1.1,
        stagger: 0.15,
        ease: "power4.out",
      });

      gsap.from(".contact-description", {
        scrollTrigger: {
          trigger: ".contact-description",
          start: "top 85%",
        },
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.from(".contact-link", {
        scrollTrigger: {
          trigger: ".contact-links",
          start: "top 85%",
        },
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".contact-footer", {
        scrollTrigger: {
          trigger: ".contact-footer",
          start: "top 90%",
        },
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="contact"
      id="contact"
    >
      <div className="contact-inner">

        <div className="contact-label">
          <span>05</span>
          CONTACT
        </div>

        <div className="contact-heading">
          <div className="contact-title-line">
            LET'S
          </div>

          <div className="contact-title-line">
            WORK
          </div>

          <div className="contact-title-line contact-title-muted">
            TOGETHER.
          </div>
        </div>

        <div className="contact-bottom">

          <p className="contact-description">
            I'm currently open to frontend development
            opportunities, internships and interesting
            digital projects.
          </p>

          <div className="contact-links">

            <a
              href="mailto:your-email@example.com"
              className="contact-link"
            >
              <span>EMAIL</span>
              <span>↗</span>
            </a>

            <a
              href="https://github.com/abhinand-akr"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span>GITHUB</span>
              <span>↗</span>
            </a>

            <a
              href="#"
              className="contact-link"
            >
              <span>LINKEDIN</span>
              <span>↗</span>
            </a>

          </div>

        </div>

        <footer className="contact-footer">

          <span>
            © 2026 ABHINAND K RAJEEVAN
          </span>

          <span>
            FRONTEND DEVELOPER // MERN
          </span>

          <span>
            INDIA
          </span>

        </footer>

      </div>
    </section>
  );
}

export default Contact;