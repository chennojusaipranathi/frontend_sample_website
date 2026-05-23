import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  AnimatePresence,
} from "framer-motion";

import "./getCourse.css";

/* =========================================================
   Animation Variants
========================================================= */

const fadeUp = {
  hidden: { opacity: 0, y: 60, filter: "blur(12px)" },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: i * 0.12,
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const cardVariant = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.92,
    rotateX: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/* =========================================================
   Floating particles
========================================================= */

function FloatingParticles() {
  return (
    <div className="gc-particles">
      {[...Array(20)].map((_, i) => (
        <span
          key={i}
          className="gc-particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${7 + Math.random() * 8}s`,
          }}
        />
      ))}
    </div>
  );
}

/* =========================================================
   Counter
========================================================= */

function Counter({ target, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const spring = useSpring(0, {
    stiffness: 50,
    damping: 16,
  });

  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) {
      spring.set(target);
    }

    const unsubscribe = spring.on("change", (v) => {
      setDisplay(Math.round(v));
    });

    return () => unsubscribe();
  }, [inView, spring, target]);

  return (
    <span ref={ref} className="gc-stat-value grad-text">
      {display}
      {suffix}
    </span>
  );
}

/* =========================================================
   Tilt Card
========================================================= */

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);

  const [tilt, setTilt] = useState({
    x: 0,
    y: 0,
  });

  function onMove(e) {
    const el = ref.current;

    if (!el) return;

    const rect = el.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -18;

    setTilt({ x, y });
  }

  function onLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{
        rotateX: tilt.y,
        rotateY: tilt.x,
      }}
      transition={{
        type: "spring",
        stiffness: 180,
        damping: 16,
      }}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   Data
========================================================= */

const pricingData = [
  {
    id: 1,
    category: "Student",
    title: "Student Offer",
    price: "₹3699",
    originalPrice: "₹13999",
    save: "SAVE ₹10301",
    requirement:
      "To avail this offer, students need a valid ID card of 2025.",
    icon: "fa-graduation-cap",
    badge: "Most Popular",
    xp: 1200,
  },
  {
    id: 2,
    category: "Alumni",
    title: "IISPPR Alumni Offer",
    price: "₹2999",
    originalPrice: "₹13999",
    save: "SAVE ₹10801",
    requirement:
      "To avail this offer, an IISPPR certificate is required.",
    icon: "fa-medal",
    badge: "Best Value",
    xp: 1500,
  },
  {
    id: 3,
    category: "Professional",
    title: "Working Professional Offer",
    price: "₹4999",
    originalPrice: "₹13999",
    save: "SAVE ₹9000",
    requirement: "Any working professional can apply.",
    icon: "fa-briefcase",
    badge: "Open Access",
    xp: 900,
  },
];

const stats = [
  { value: 15, suffix: "+", label: "Modules" },
  { value: 50, suffix: "h", label: "Learning Hours" },
  { value: 300, suffix: "+", label: "Enrolled Learners" },
  { value: 100, suffix: "%", label: "Online Access" },
];

const features = [
  {
    icon: "fa-book-open",
    text: "ISBN-Registered Publication",
  },
  {
    icon: "fa-certificate",
    text: "Gold Medal Recognition",
  },
  {
    icon: "fa-users",
    text: "Expert Faculty Mentorship",
  },
  {
    icon: "fa-globe",
    text: "Globally Accessible Certificate",
  },
  {
    icon: "fa-flask",
    text: "Applied Capstone Project",
  },
  {
    icon: "fa-chart-line",
    text: "Data Science & AI Focus",
  },
];

/* =========================================================
   Component
========================================================= */

function GetCourse() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.8],
    [1, 0]
  );

  return (
    <div className="gcPage">
      <FloatingParticles />

      {/* Progress */}
      <motion.div
        className="gc-progress-bar"
        style={{
          scaleX: useSpring(useScroll().scrollYProgress, {
            stiffness: 120,
            damping: 30,
          }),
        }}
      />

      {/* Orbs */}
      <div className="gc-orb gc-orb--1" />
      <div className="gc-orb gc-orb--2" />
      <div className="gc-orb gc-orb--3" />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="gc-hero" ref={heroRef}>
        <motion.div
          className="container gc-hero-inner"
          style={{
            y: heroY,
            opacity: heroOpacity,
          }}
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div
              className="gc-live-badge"
              variants={fadeUp}
              custom={0}
            >
              <span className="gc-live-dot" />
              LIMITED ENROLLMENT — PRE-LAUNCH PRICING ACTIVE
            </motion.div>

            <motion.h1
              className="gc-hero-title"
              variants={fadeUp}
              custom={1}
            >
              Special{" "}
              <span className="gc-title-grad">
                Pre-Launch
              </span>
              <br />
              Fee Structure
            </motion.h1>

            <motion.p
              className="gc-hero-sub"
              variants={fadeUp}
              custom={2}
            >
              Unlock your potential with our comprehensive
              research curriculum and industry-focused
              learning experience.
            </motion.p>

            <motion.div
              className="gc-stats-row glass"
              variants={fadeUp}
              custom={3}
            >
              {stats.map(({ value, suffix, label }) => (
                <motion.div
                  key={label}
                  className="gc-stat"
                  whileHover={{
                    y: -8,
                    scale: 1.04,
                  }}
                >
                  <Counter
                    target={value}
                    suffix={suffix}
                  />
                  <span className="gc-stat-label">
                    {label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="gc-scroll-hint"
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
        >
          <span className="gc-scroll-label">
            Scroll to explore
          </span>

          <div className="gc-scroll-line" />
        </motion.div>
      </section>

      {/* =====================================================
          OFFER
      ===================================================== */}

      <section className="gc-section container">
        <motion.div
          className="gc-offer-banner"
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          whileHover={{
            scale: 1.015,
          }}
        >
          <div className="gc-offer-glow" />

          <div className="gc-offer-left">
            <span className="eyebrow">
              <i className="fa-solid fa-rocket" />
              Field Research Fellowship
            </span>

            <h2 className="gc-offer-title">
              IISPPR Field Research Fellowship
            </h2>

            <p className="gc-offer-actual">
              Actual Fee:{" "}
              <span className="gc-offer-strike">
                ₹13,999
              </span>
            </p>
          </div>

          <div className="gc-offer-right">
            <div className="gc-offer-tag">
              <i className="fa-solid fa-bolt" />
              PRE-LAUNCH OFFER
            </div>

            <p className="gc-offer-seats">
              Limited seats remaining
            </p>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          FEATURES
      ===================================================== */}

      <section className="gc-section container">
        <motion.div
          className="gc-features-grid"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {features.map(({ icon, text }) => (
            <motion.div
              key={text}
              className="gc-feature-chip glass"
              variants={cardVariant}
              whileHover={{
                y: -10,
                scale: 1.03,
                rotateX: 8,
                rotateY: 4,
              }}
            >
              <span className="gc-feature-icon">
                <i className={`fa-solid ${icon}`} />
              </span>

              <span className="gc-feature-text">
                {text}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* =====================================================
          PRICING
      ===================================================== */}

      <section className="gc-section container">
        <motion.div
          className="gc-pricing-header"
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.4,
          }}
          variants={stagger}
        >
          <motion.span
            className="eyebrow"
            variants={fadeUp}
            custom={0}
          >
            <i className="fa-solid fa-tag" />
            Choose Your Plan
          </motion.span>

          <motion.h2
            className="gc-pricing-title"
            variants={fadeUp}
            custom={1}
          >
            Select Your{" "}
            <span className="grad-text">
              Access Tier
            </span>
          </motion.h2>

          <motion.p
            className="gc-pricing-sub"
            variants={fadeUp}
            custom={2}
          >
            Every tier includes full curriculum
            access, mentorship, and publication
            opportunity.
          </motion.p>
        </motion.div>

        <motion.div
          className="gc-cards-grid"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
        >
          {pricingData.map((price, i) => (
            <motion.div
              key={price.id}
              variants={cardVariant}
            >
              <TiltCard className="gc-price-card-wrap">
                <motion.div
                  className={`gc-price-card glass-card ${
                    i === 1
                      ? "gc-price-card--featured"
                      : ""
                  }`}
                  whileHover={{
                    y: -16,
                    scale: 1.03,
                  }}
                >
                  <div className="gc-price-shine" />

                  <div className="gc-price-bar" />

                  <div className="gc-price-badge">
                    <i
                      className={`fa-solid ${price.icon}`}
                    />
                    {price.badge}
                  </div>

                  <p className="gc-price-category">
                    {price.category}
                  </p>

                  <h3 className="gc-price-title">
                    {price.title}
                  </h3>

                  <div className="gc-xp-row">
                    <span className="gc-xp-label">
                      <i className="fa-solid fa-star" />
                      {price.xp} XP Unlocked
                    </span>

                    <div className="gc-xp-track">
                      <motion.div
                        className="gc-xp-fill"
                        initial={{
                          width: 0,
                        }}
                        whileInView={{
                          width: `${
                            (price.xp / 1500) * 100
                          }%`,
                        }}
                        transition={{
                          duration: 1.4,
                          delay: 0.3,
                        }}
                      />
                    </div>
                  </div>

                  <div className="divider" />

                  <div className="gc-price-section">
                    <p className="gc-price-original">
                      {price.originalPrice}
                    </p>

                    <p className="gc-price-current">
                      {price.price}
                    </p>

                    <div className="gc-save-tag">
                      <i className="fa-solid fa-circle-check" />
                      {price.save}
                    </div>
                  </div>

                  <div className="gc-req-box">
                    <p className="gc-req-label">
                      <i className="fa-solid fa-shield-halved" />
                      Eligibility
                    </p>

                    <p className="gc-req-text">
                      {price.requirement}
                    </p>
                  </div>

                  <button
                    className={`gc-get-btn ${
                      i === 1
                        ? "gc-get-btn--primary"
                        : ""
                    }`}
                  >
                    <span className="gc-btn-shine" />

                    <i className="fa-solid fa-unlock" />

                    Enrol Now

                    <i className="fa-solid fa-arrow-right" />
                  </button>
                </motion.div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="gc-section container">
        <motion.div
          className="gc-bottom-cta glass-card"
          initial={{
            opacity: 0,
            y: 100,
            scale: 0.92,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          whileHover={{
            scale: 1.02,
          }}
        >
          <div className="gc-bottom-cta-bar" />

          <i className="fa-solid fa-lock-open gc-bottom-icon" />

          <h3 className="gc-bottom-title">
            Ready to Start Your{" "}
            <span className="grad-text">
              Research Journey?
            </span>
          </h3>

          <p className="gc-bottom-sub">
            Join hundreds of learners already
            enrolled in IISPPR's flagship program.
            Pre-launch pricing ends soon.
          </p>

          <button className="btn btn-primary gc-bottom-btn">
            <i className="fa-solid fa-rocket" />
            Claim Pre-Launch Access
          </button>
        </motion.div>
      </section>
    </div>
  );
}

export default GetCourse;