import './Admissions.css';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const EASE = [0.16, 1, 0.3, 1];

const dates = [
  {
    icon: 'fa-regular fa-calendar',
    label: 'Application Deadline',
    value: 'June 30, 2026',
    accent: '108,99,255',
  },
  {
    icon: 'fa-regular fa-alarm-clock',
    label: 'Program Start',
    value: '1st week of September 2026',
    accent: '0,212,255',
  },
  {
    icon: 'fa-solid fa-hourglass-start',
    label: 'Duration',
    value: '60 Days',
    accent: '255,107,157',
  },
  {
    icon: 'fa-solid fa-circle-check',
    label: 'Mode',
    value: 'Completely Online',
    accent: '74,222,128',
  },
];

const highlights = [
  { icon: '🎓', text: 'World-class faculty' },
  { icon: '🌍', text: 'Global cohort' },
  { icon: '📊', text: 'Data-driven curriculum' },
  { icon: '🏆', text: '98% placement rate' },
];

function Admissions() {
  const navigate = useNavigate();
  const leftRef  = useRef(null);
  const rightRef = useRef(null);
  const leftInView  = useInView(leftRef,  { once: true, margin: '-60px' });
  const rightInView = useInView(rightRef, { once: true, margin: '-60px' });

  function handleApply() {
    navigate('/enquiry');
  }

  return (
    <div className="admissions">

      {/* Ambient orbs */}
      <div className="adm__orb adm__orb--1" aria-hidden="true" />
      <div className="adm__orb adm__orb--2" aria-hidden="true" />
      <div className="adm__orb adm__orb--3" aria-hidden="true" />
      <div className="adm__grid" aria-hidden="true" />

      <div className="adm__inner">

        {/* ══════════════════════
            LEFT — Content
        ══════════════════════ */}
        <motion.div
          className="adm__left"
          ref={leftRef}
          initial={{ opacity: 0, x: -48 }}
          animate={leftInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.75, ease: EASE }}
        >
          {/* Eyebrow */}
          <div className="adm__eyebrow">
            <span className="adm__eyebrow-dot" aria-hidden="true" />
            Admissions 2026
          </div>

          {/* Heading */}
          <h1 className="adm__heading">
            IISPPR Field &amp;{' '}
            <span className="adm__heading-grad">Research</span>
            <br />Fellowship
          </h1>

          {/* Description */}
          <p className="adm__description">
            Join a cohort of high achievers. Master the art of data-driven
            decision making with our comprehensive curriculum designed for
            future leaders in policy and analytics.
          </p>

          {/* Highlights row */}
          <div className="adm__highlights">
            {highlights.map(({ icon, text }, i) => (
              <motion.div
                className="adm__highlight"
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={leftInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.55, ease: EASE }}
              >
                <span className="adm__highlight-icon" aria-hidden="true">{icon}</span>
                <span className="adm__highlight-text">{text}</span>
              </motion.div>
            ))}
          </div>

          {/* Quotation */}
          <motion.div
            className="adm__quote"
            initial={{ opacity: 0, y: 24 }}
            animate={leftInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.55, duration: 0.65, ease: EASE }}
          >
            <div className="adm__quote-mark" aria-hidden="true">"</div>
            <p>
              Education is the passport to the future, for tomorrow belongs
              to those who prepare for it today.
            </p>
            <div className="adm__quote-author">— Malcolm X</div>
          </motion.div>

        </motion.div>

        {/* ══════════════════════
            RIGHT — Dates card
        ══════════════════════ */}
        <motion.div
          className="adm__right"
          ref={rightRef}
          initial={{ opacity: 0, x: 48, y: 20 }}
          animate={rightInView ? { opacity: 1, x: 0, y: 0 } : {}}
          transition={{ duration: 0.75, ease: EASE, delay: 0.1 }}
        >
          {/* Gradient border */}
          <div className="adm__card-border" aria-hidden="true" />
          {/* Corner glow */}
          <div className="adm__card-glow" aria-hidden="true" />

          {/* Card header */}
          <div className="adm__card-header">
            <div className="adm__card-icon" aria-hidden="true">
              <i className="fa-solid fa-calendar-star" />
            </div>
            <div>
              <h4 className="adm__card-title">Important Dates</h4>
              <p className="adm__card-subtitle">Fellowship Cohort 2026</p>
            </div>
          </div>

          {/* Divider */}
          <div className="adm__divider" aria-hidden="true" />

          {/* Date rows */}
          <div className="adm__dates">
            {dates.map(({ icon, label, value, accent }, i) => (
              <motion.div
                className="adm__date-row"
                key={i}
                style={{ '--date-rgb': accent }}
                initial={{ opacity: 0, x: 24 }}
                animate={rightInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.25 + i * 0.10, duration: 0.55, ease: EASE }}
                whileHover={{ x: 5, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
              >
                <motion.div
                  className="adm__date-icon"
                  whileHover={{ scale: 1.12, rotate: -8 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 16 }}
                >
                  <i className={icon} aria-hidden="true" />
                  <div className="adm__date-icon-glow" aria-hidden="true" />
                </motion.div>
                <div className="adm__date-content">
                  <span className="adm__date-label">{label}</span>
                  <span className="adm__date-value">{value}</span>
                </div>
                <div className="adm__date-arrow" aria-hidden="true">
                  <i className="fa-solid fa-chevron-right" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <div className="adm__divider" aria-hidden="true" />

          {/* CTA */}
          <div className="adm__cta">
            <motion.button
              className="adm__apply-btn"
              onClick={handleApply}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 18 }}
              aria-label="Apply for Admission"
            >
              <span className="adm__btn-shine" aria-hidden="true" />
              <i className="fa-solid fa-paper-plane" aria-hidden="true" />
              Apply for Admission
            </motion.button>
            <p className="adm__seats-note">
              <span className="adm__seats-dot" aria-hidden="true" />
              Limited seats available for the 2026 cohort.
            </p>
          </div>

        </motion.div>

      </div>
    </div>
  );
}

export default Admissions;