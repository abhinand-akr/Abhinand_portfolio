import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Node.js",
    "Express",
    "MongoDB",
];

function Skills() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".skills-label", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
            });

            gsap.from(".skill-core", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                scale: 0.5,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
            });

            gsap.from(".skill-item", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 65%",
                },
                opacity: 0,
                y: 20,
                duration: 0.7,
                stagger: 0.12,
                ease: "power3.out",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="skills" id="skills">
            <div className="skills-label">
                <span>02</span>
                TECHNOLOGY STACK
            </div>

            <div className="skills-intro">
                <h2>
                    THE TOOLS
                    <br />
                    BEHIND THE
                    <br />
                    EXPERIENCE.
                </h2>
            </div>

            <div className="skills-system">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />

                <div className="skill-core">
                    <span>CORE</span>
                    <strong>DEV</strong>
                </div>

                {skills.map((skill, index) => (
                    <div
                        key={skill}
                        className={`skill-item skill-${index + 1}`}
                    >
                        {skill}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;