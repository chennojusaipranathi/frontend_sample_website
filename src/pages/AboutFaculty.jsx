import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";

import "./AboutFaculty.css";

const fadeUp = {
  hidden: { opacity: 0, y: 50, filter: "blur(12px)" },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: i * 0.12,
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const faculty = [
  {
    id: "1",
    image:
      "https://jgu.edu.in/jgbs/storage/321/Areiba-Arif.webp",
    name: "Dr. Areiba Arif",
    role: "Assistant Professor",
    institution:
      "Jindal Global Business School, OP Jindal Global University",
    bio:
      "Dr. Areiba Arif specializes in public policy and management with a focus on healthcare systems, policy implementation, migration, aging, and social equity.",
    qualifications: [
      "Ph.D. — IIM Ahmedabad",
      "Master of Public Health — TISS Mumbai",
      "Bachelor of Dental Surgery — AMU",
    ],
    sectionLabel: "Selected Publications",
    sectionItems: [
      "Online social support exchange research",
      "Covid-19 Cure Perceptions research",
    ],
    expertise: [
      "Health Policy",
      "Mental Health",
      "Migration",
      "Policy Implementation",
    ],
  },

  {
    id: "2",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa_8r3L_X_FYJegYmoWbKR64LjebELyUodqQ&s",
    name: "Prof. (Dr.) Syed Shariq Husain",
    role: "Assistant Professor",
    institution:
      "Jindal School of Government and Public Policy",
    bio:
      "His work focuses on network science, machine learning, complexity, and computational social science for public policy systems.",
    qualifications: [
      "Ph.D. — JNU",
      "M.Sc. — Jamia Millia Islamia",
    ],
    sectionLabel: "Courses Taught",
    sectionItems: [
      "Complexity and Public Policy",
      "Data Science with Python",
      "Computational Techniques",
    ],
    expertise: [
      "Complex Networks",
      "Data Science",
      "Machine Learning",
      "Public Policy",
    ],
  },

  {
    id: "3",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4US-qS-hQVDKVXGIX8cEbyQfagdoYxuNHYQ&s",
    name: "Dr. Faiz Noor Khan Yusufi",
    role: "Assistant Professor",
    institution:
      "Department of Statistics & Operations Research, AMU",
    bio:
      "Dr. Yusufi works in biostatistics, operations research, and advanced statistical data analytics with experience in academic and applied research.",
    qualifications: [
      "Ph.D. in Statistics",
      "M.Sc. — National University of Singapore",
      "B.Sc. — AMU",
    ],
    sectionLabel: "Professional Experience",
    sectionItems: [
      "Published research in reputed journals",
      "Patent-linked research projects",
      "Invited statistical lectures",
    ],
    expertise: [
      "Biostatistics",
      "Operations Research",
      "Analytics",
      "Statistics",
    ],
  },
];

/* =========================================================
   TILT CARD
========================================================= */

function TiltCard({ children }) {
  const ref = useRef(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  function handleMove(e) {
    const rect = ref.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    rotateY.set((x - centerX) / 20);
    rotateX.set(-(y - centerY) / 20);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className="af-tilt-wrap"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   FACULTY CARD
========================================================= */

function FacultyCard({ member, index }) {
  return (
    <motion.section
      id={member.id}
      className="af-card glass-card"
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="af-card-noise" />

      <div className="af-card-bar" />

      <TiltCard>
        <div className="af-card-inner">

          {/* LEFT */}
          <div className="af-identity">

            <motion.div
              className="af-avatar-wrap"
              whileHover={{
                scale: 1.06,
                rotate: -2,
              }}
              transition={{
                type: "spring",
                stiffness: 200,
              }}
            >
              <div className="af-avatar-ring" />
              <div className="af-avatar-glow" />

              <img
                src={member.image}
                alt={member.name}
                className="af-avatar-img"
              />

              <motion.div
                className="af-index-badge"
                animate={{
                  y: [0, -4, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.5,
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </motion.div>
            </motion.div>

            <motion.h2
              className="af-name"
              whileHover={{
                letterSpacing: "0.02em",
              }}
            >
              {member.name}
            </motion.h2>

            <p className="af-role">{member.role}</p>

            <p className="af-institution">
              {member.institution}
            </p>

            <div className="af-tags">
              {member.expertise.map((tag) => (
                <motion.span
                  key={tag}
                  className="tag"
                  whileHover={{
                    y: -4,
                    scale: 1.05,
                  }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <motion.div
            className="af-details"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >

            {/* BIO */}
            <motion.div
              className="af-block"
              variants={fadeUp}
              custom={0}
            >
              <h4 className="af-block-title">
                <span className="af-icon">
                  <i className="fa-solid fa-user" />
                </span>
                Biography
              </h4>

              <p className="af-block-body">
                {member.bio}
              </p>
            </motion.div>

            {/* QUALIFICATIONS */}
            <motion.div
              className="af-block"
              variants={fadeUp}
              custom={1}
            >
              <h4 className="af-block-title">
                <span className="af-icon">
                  <i className="fa-solid fa-graduation-cap" />
                </span>
                Qualifications
              </h4>

              <ul className="af-qual-list">
                {member.qualifications.map((q) => (
                  <motion.li
                    key={q}
                    className="af-qual-item"
                    whileHover={{
                      x: 6,
                    }}
                  >
                    <span className="af-dot" />
                    {q}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* SECTION */}
            <motion.div
              className="af-block"
              variants={fadeUp}
              custom={2}
            >
              <h4 className="af-block-title">
                <span className="af-icon">
                  <i className="fa-solid fa-book-open" />
                </span>
                {member.sectionLabel}
              </h4>

              <div className="af-item-list">
                {member.sectionItems.map((item) => (
                  <motion.div
                    key={item}
                    className="af-item"
                    whileHover={{
                      scale: 1.02,
                      x: 8,
                    }}
                  >
                    <i className="fa-solid fa-arrow-right" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </motion.div>
        </div>
      </TiltCard>
    </motion.section>
  );
}

/* =========================================================
   MAIN
========================================================= */

function AboutFaculty() {
  const location = useLocation();

  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.8],
    [1, 0]
  );

  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");

      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
        });
      }
    }
  }, [location]);

  return (
    <div className="aboutFaculty">

      {/* Progress */}
      <motion.div
        className="af-progress"
        style={{
          scaleX: smoothScale,
        }}
      />

      {/* ORBS */}
      <div className="af-orb af-orb-1" />
      <div className="af-orb af-orb-2" />
      <div className="af-orb af-orb-3" />

      {/* HERO */}
      <section
        className="af-hero"
        ref={heroRef}
      >
        <motion.div
          className="container af-hero-inner"
          style={{
            y,
            opacity,
          }}
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div
              className="af-live"
              variants={fadeUp}
              custom={0}
            >
              <span className="af-live-dot" />
              WORLD CLASS FACULTY NETWORK
            </motion.div>

            <motion.h1
              className="af-title"
              variants={fadeUp}
              custom={1}
            >
              Meet Our
              <span className="grad-text">
                {" "}Elite Faculty
              </span>
            </motion.h1>

            <motion.p
              className="af-sub"
              variants={fadeUp}
              custom={2}
            >
              Learn from globally recognized
              academics, researchers, data
              scientists, and public policy experts.
            </motion.p>
          </motion.div>
        </motion.div>
      </section>

      {/* FACULTY */}
      <div className="container af-cards-list">
        {faculty.map((member, i) => (
          <FacultyCard
            key={member.id}
            member={member}
            index={i}
          />
        ))}
      </div>

    </div>
  );
}

export default AboutFaculty;