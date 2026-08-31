import { useEffect, useRef } from "react";
import gsap from "gsap";

function Preloader({ onComplete }) {
  const preloaderRef = useRef(null);
  const progressRef = useRef(null);
  const statusRef = useRef(null);

  useEffect(() => {
    const progress = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(preloaderRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete,
        });
      },
    });

    tl.to(progress, {
      value: 100,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        if (progressRef.current) {
          progressRef.current.textContent = `${Math.round(progress.value)}%`;
        }
      },
    });

    tl.to(statusRef.current, {
      opacity: 0,
      duration: 0.3,
    });

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="preloader">
      <div className="preloader-content">
        <div className="system-label">SYSTEM ONLINE</div>

        <div ref={statusRef} className="boot-status">
          <p>&gt; INITIALIZING PORTFOLIO v2.0</p>
          <p>&gt; NEURAL LINK ESTABLISHED</p>
          <p>&gt; LOADING EXPERIENCE...</p>
        </div>

        <div className="progress-wrapper">
          <div className="progress-bar">
            <div className="progress-fill" />
          </div>

          <span ref={progressRef}>0%</span>
        </div>
      </div>
    </div>
  );
}

export default Preloader;