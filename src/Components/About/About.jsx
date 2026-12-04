import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-label", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".about-line", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
      });

      gsap.from(".about-text", {
        scrollTrigger: {
          trigger: ".about-text",
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="about" id="about">
      <div className="about-inner">

        <div className="about-label">
          <span>01</span>
          ABOUT ME
        </div>

        <div className="about-heading">
          <div className="about-line">I DON'T JUST</div>
          <div className="about-line">WRITE CODE.</div>
          <div className="about-line about-highlight">
            I BUILD EXPERIENCES.
          </div>
        </div>

        <div className="about-bottom">
          <p className="about-text">
            I'm Abhinand K Rajeevan, a software developer focused on building modern, responsive
            web applications. I work with React and JavaScript on
            the frontend while developing my backend skills with
            Node.js, Express and MongoDB.
          </p>

          <div className="about-meta">
            <div>
              <span>BASED IN</span>
              <strong>INDIA</strong>
            </div>

            <div>
              <span>FOCUS</span>
              <strong>FULL-STACK</strong>
            </div>

            <div>
              <span>STACK</span>
              <strong>MERN</strong>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;