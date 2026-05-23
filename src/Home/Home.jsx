// Home.jsx
import './Home.css';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

/* ── Shared easing ── */
const EASE = [0.16, 1, 0.3, 1];

/* ── Stagger container ── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

/* ── Individual reveal ── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE },
  },
};

const slideRight = {
  hidden: { opacity: 0, x: 60, rotateY: -12, scale: 0.94 },
  visible: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
    transition: { duration: 1, ease: EASE },
  },
};

const stats = [
  { value: '2,400+', label: 'Fellows Trained' },
  { value: '98%', label: 'Placement Rate' },
  { value: '40+', label: 'Research Labs' },
];

function Home() {
  const navigate = useNavigate();

  function handleGetCourse() {
    navigate('/getCourse');
  }

  return (
    <div className="home" id="home">

      {/* Aurora layers */}
      <div className="home__aurora home__aurora--1" />
      <div className="home__aurora home__aurora--2" />
      <div className="home__aurora home__aurora--3" />

      {/* Ambient Orbs */}
      <div className="home__orb home__orb--1" />
      <div className="home__orb home__orb--2" />
      <div className="home__orb home__orb--3" />
      <div className="home__orb home__orb--4" />

      {/* Grid */}
      <div className="home__grid" />

      {/* Noise */}
      <div className="home__noise" />

      <div className="home__inner">

        {/* LEFT CONTENT */}
        <motion.div
          className="home__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          <motion.div className="home__eyebrow" variants={fadeUp}>
            <span className="home__eyebrow-dot" />
            Future Research Ecosystem
          </motion.div>

          <motion.h1 className="home__heading" variants={fadeUp}>
            Next Gen
            <br />
            <span className="home__heading-grad">Research</span>{' '}
            <span className="home__heading-outline">Experience</span>
          </motion.h1>

          <motion.p className="home__description" variants={fadeUp}>
            Build the future through immersive learning, elite mentorship,
            futuristic research environments, and data-powered innovation.
          </motion.p>

          {/* CTA */}
          <motion.div className="home__cta-row" variants={fadeUp}>

            <motion.button
              className="home__btn home__btn--primary"
              onClick={handleGetCourse}
              whileHover={{
                scale: 1.04,
                y: -4,
                rotateX: -4,
              }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="home__btn-shine" />
              Start Journey
            </motion.button>

            <motion.button
              className="home__btn home__btn--ghost"
              whileHover={{
                scale: 1.03,
                y: -3,
              }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Labs
            </motion.button>

          </motion.div>

          {/* Stats */}
          <motion.div className="home__stats" variants={fadeUp}>
            {stats.map((item, i) => (
              <motion.div
                key={i}
                className="home__stat"
                whileHover={{
                  y: -8,
                  rotateX: 8,
                  scale: 1.03,
                }}
              >
                <span className="home__stat-value">{item.value}</span>
                <span className="home__stat-label">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          className="home__visual"
          variants={slideRight}
          initial="hidden"
          animate="visible"
        >

          {/* Floating cube */}
          <div className="home__cube home__cube--1" />
          <div className="home__cube home__cube--2" />

          {/* Rings */}
          <div className="home__ring home__ring--1" />
          <div className="home__ring home__ring--2" />
          <div className="home__ring home__ring--3" />

          <motion.div
            className="home__img-frame"
            animate={{
              y: [0, -18, 0],
              rotateY: [0, 3, 0],
              rotateX: [0, -2, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >

            <div className="home__img-glow" />

            <img
              src="https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?q=80&w=900&auto=format&fit=crop"
              alt="Research"
              className="home__img"
            />

            <div className="home__img-overlay" />

            {/* Top badge */}
            <motion.div
              className="home__badge home__badge--tl"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            >
              <span className="home__badge-icon">🚀</span>
              <div>
                <p className="home__badge-title">AI Powered</p>
                <p className="home__badge-sub">Immersive Labs</p>
              </div>
            </motion.div>

            {/* Bottom badge */}
            <motion.div
              className="home__badge home__badge--br"
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
            >
              <span className="home__badge-icon">⚡</span>
              <div>
                <p className="home__badge-title">Innovation Hub</p>
                <p className="home__badge-sub">Global Access</p>
              </div>
            </motion.div>

          </motion.div>

        </motion.div>

      </div>

    </div>
  );
}

export default Home;