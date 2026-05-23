import './CourseCards.css';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

const courseData = [
  {
    icon: '⏰',
    heading: 'Program Duration',
    description:
      '36–50 hours daily over 60 days. A rigorous journey of pure persistence and depth.',
    accent: 'var(--clr-primary, #6C63FF)',
    accentRgb: '108,99,255',
    tag: 'Intensive',
  },
  {
    icon: '📅',
    heading: 'Class Dates',
    description:
      'Commencing the 1st week of September. Accessible globally via our online platform.',
    accent: 'var(--clr-secondary, #00D4FF)',
    accentRgb: '0,212,255',
    tag: 'Global Access',
  },
  {
    icon: '🛏️',
    heading: 'Class Timings',
    description:
      'Designed for professionals: Evening sessions, limited to 3 impact-filled classes per week.',
    accent: 'var(--clr-accent, #FF6B9D)',
    accentRgb: '255,107,157',
    tag: 'Flexible',
  },
];

const EASE = [0.16, 1, 0.3, 1];

const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 50, scale: 0.96 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.7, ease: EASE } },
};

const headerVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

function CourseCards() {
  const navigate = useNavigate();

  function handleEnroll() {
    navigate('/enquiry');
  }

  return (
    <section className="courseSection">

      {/* Section header */}
      <motion.div
        className="courseSection__header"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        <motion.div className="courseSection__eyebrow" variants={headerVariants}>
          <span className="courseSection__eyebrow-dot" aria-hidden="true" />
          Program Structure
        </motion.div>

        <motion.h2 className="courseSection__title" variants={headerVariants}>
          What to{' '}
          <span className="courseSection__title-grad">Expect</span>
        </motion.h2>

        <motion.p className="courseSection__subtitle" variants={headerVariants}>
          A world-class curriculum built for ambitious researchers and professionals.
        </motion.p>
      </motion.div>

      {/* Cards grid */}
      <motion.div
        className="courseDiv"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {courseData.map((course, index) => (
          <motion.div
            className="courseCard"
            key={index}
            variants={cardVariants}
            style={{
              '--card-accent':     course.accent,
              '--card-accent-rgb': course.accentRgb,
            }}
          >
            <div className="courseInner">

              {/* ── FRONT ── */}
              <div className="courseFront">

                {/* Ambient glow behind icon */}
                <div className="courseFront__glow" aria-hidden="true" />

                {/* Tag */}
                <div className="courseFront__tag">{course.tag}</div>

                {/* Icon */}
                <motion.div
                  className="iconBox"
                  whileHover={{ scale: 1.12, rotate: -6 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 16 }}
                >
                  {course.icon}
                </motion.div>

                <h1>{course.heading}</h1>

                <div className="line" aria-hidden="true" />

                <p className="hoverText">
                  <span className="hoverText__icon" aria-hidden="true">↕</span>
                  Hover to reveal
                </p>

              </div>

              {/* ── BACK ── */}
              <div className="courseBack">

                {/* Corner accent orb */}
                <div className="courseBack__orb" aria-hidden="true" />

                <div className="courseBack__icon">{course.icon}</div>

                <h2>{course.heading}</h2>

                <p>{course.description}</p>

                <motion.button
                  className="courseBtn"
                  onClick={handleEnroll}
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                >
                  <span className="courseBtn__shine" aria-hidden="true" />
                  Enroll Now
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.button>

              </div>

            </div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}

export default CourseCards;