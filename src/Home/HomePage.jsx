import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

import Home        from "./Home";
import HomeAbout   from "./HomeAbout";
import CourseCards from "./CourseCards";
import Curriculum  from "../pages/Curriculum";
import Publication from "./Publication";
import Faculty     from "../pages/Faculty";
import Footer      from "../boilerplate/Footer";

import "./Home.css";

/* ── Reusable scroll-reveal wrapper ── */
function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        delay,
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* ── Thin gradient section divider ── */
function SectionDivider() {
  return (
    <div className="hp-divider" aria-hidden="true">
      <div className="hp-divider__line" />
    </div>
  );
}

function HomePage() {
  /* ── Scroll-progress bar at top of page ── */
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  /* ── Restore scroll position on mount ── */
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="homePage">

      {/* ── Scroll progress indicator ── */}
      <motion.div
        className="hp-scroll-progress"
        style={{ scaleX }}
        aria-hidden="true"
      />

      {/* ── Hero — no reveal wrapper, it self-animates ── */}
      <section className="hp-section hp-section--hero">
        <Home />
      </section>

      <SectionDivider />

      {/* ── About ── */}
      <section className="hp-section">
        <Reveal delay={0.05}>
          <HomeAbout />
        </Reveal>
      </section>

      <SectionDivider />

      {/* ── Course Cards ── */}
      <section className="hp-section">
        <Reveal delay={0.05}>
          <CourseCards />
        </Reveal>
      </section>

      <SectionDivider />

      {/* ── Curriculum ── */}
      <section className="hp-section">
        <Reveal delay={0.05}>
          <Curriculum />
        </Reveal>
      </section>

      <SectionDivider />

      {/* ── Faculty ── */}
      <section className="hp-section">
        <Reveal delay={0.05}>
          <Faculty />
        </Reveal>
      </section>

      <SectionDivider />

      {/* ── Publication ── */}
      <section className="hp-section">
        <Reveal delay={0.05}>
          <Publication />
        </Reveal>
      </section>

      {/* ── Footer — no divider, has its own top border ── */}
      <Footer />

    </div>
  );
}

export default HomePage;