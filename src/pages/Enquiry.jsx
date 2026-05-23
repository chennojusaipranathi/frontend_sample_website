import './Enquiry.css';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE, delay } },
});

const contactInfo = [
  { icon: 'fa-solid fa-envelope',      label: 'Email Us',    value: 'admissions@iisppr.org'  },
  { icon: 'fa-solid fa-phone',         label: 'Call Us',     value: '+91 98765 43210'         },
  { icon: 'fa-solid fa-location-dot',  label: 'Location',    value: 'New Delhi, India'        },
];

function Enquiry() {
  const formRef  = useRef(null);
  const formView = useInView(formRef, { once: true, margin: '-60px' });

  return (
    <div className="enquiry-main">

      {/* Background overlay */}
      <div className="enq__overlay" aria-hidden="true" />

      {/* Ambient orbs over bg */}
      <div className="enq__orb enq__orb--1" aria-hidden="true" />
      <div className="enq__orb enq__orb--2" aria-hidden="true" />

      <div className="enq__inner">

        {/* ══════════════════════
            LEFT — Info panel
        ══════════════════════ */}
        <motion.div
          className="enq__left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div className="enq__eyebrow" variants={fadeUp(0)}>
            <span className="enq__eyebrow-dot" aria-hidden="true" />
            Get in Touch
          </motion.div>

          <motion.h1 className="enq__heading" variants={fadeUp(0.08)}>
            Student<br />
            <span className="enq__heading-grad">Enquiry</span>
          </motion.h1>

          <motion.p className="enq__subtext" variants={fadeUp(0.16)}>
            Start your journey with IISPPR today. Fill in your details and our
            admissions team will reach out within 24 hours.
          </motion.p>

          {/* Contact chips */}
          <div className="enq__contact-list">
            {contactInfo.map(({ icon, label, value }, i) => (
              <motion.div
                className="enq__contact-item"
                key={i}
                variants={fadeUp(0.22 + i * 0.09)}
              >
                <div className="enq__contact-icon" aria-hidden="true">
                  <i className={icon} />
                </div>
                <div className="enq__contact-text">
                  <span className="enq__contact-label">{label}</span>
                  <span className="enq__contact-value">{value}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust badges */}
          <motion.div className="enq__trust" variants={fadeUp(0.55)}>
            {['🔒 100% Secure', '⚡ Quick Response', '🌍 Global Access'].map((badge, i) => (
              <span className="enq__trust-badge" key={i}>{badge}</span>
            ))}
          </motion.div>

        </motion.div>

        {/* ══════════════════════
            RIGHT — Form card
        ══════════════════════ */}
        <motion.div
          className="enq__form-card"
          ref={formRef}
          initial={{ opacity: 0, x: 48, y: 20 }}
          animate={formView ? { opacity: 1, x: 0, y: 0 } : {}}
          transition={{ duration: 0.75, ease: EASE, delay: 0.1 }}
        >
          {/* Gradient border */}
          <div className="enq__card-border" aria-hidden="true" />
          {/* Corner glow */}
          <div className="enq__card-glow" aria-hidden="true" />

          <div className="enq__form-header">
            <h2 className="enq__form-title">Fill in your details</h2>
            <p className="enq__form-subtitle">All fields marked are required</p>
          </div>

          <form className="enq__form" noValidate>

            {/* Row 1 */}
            <div className="enq__row">
              <div className="enq__field">
                <label htmlFor="fullName" className="enq__label">
                  Full Name
                </label>
                <div className="enq__input-wrap">
                  <i className="fa-regular fa-user enq__input-icon" aria-hidden="true" />
                  <input
                    type="text"
                    id="fullName"
                    className="enq__input"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>

              <div className="enq__field">
                <label htmlFor="email" className="enq__label">
                  Email Address
                </label>
                <div className="enq__input-wrap">
                  <i className="fa-regular fa-envelope enq__input-icon" aria-hidden="true" />
                  <input
                    type="email"
                    id="email"
                    className="enq__input"
                    placeholder="abc@gmail.com"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="enq__row">
              <div className="enq__field">
                <label htmlFor="phno" className="enq__label">
                  Phone Number
                </label>
                <div className="enq__input-wrap">
                  <i className="fa-solid fa-phone enq__input-icon" aria-hidden="true" />
                  <input
                    type="tel"
                    id="phno"
                    className="enq__input"
                    placeholder="10-digit Number"
                    required
                  />
                </div>
              </div>

              <div className="enq__field">
                <label htmlFor="org" className="enq__label">
                  Organization
                </label>
                <div className="enq__input-wrap">
                  <i className="fa-solid fa-building enq__input-icon" aria-hidden="true" />
                  <input
                    type="text"
                    id="org"
                    className="enq__input"
                    placeholder="University / Company"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Interested course — readonly */}
            <div className="enq__field enq__field--full">
              <label htmlFor="interest" className="enq__label">
                Interested Course
              </label>
              <div className="enq__input-wrap">
                <i className="fa-solid fa-graduation-cap enq__input-icon" aria-hidden="true" />
                <input
                  type="text"
                  id="interest"
                  className="enq__input enq__input--readonly"
                  defaultValue="IISPPR Field & Research Fellowship"
                  readOnly
                />
                <span className="enq__input-badge">Selected</span>
              </div>
            </div>

            {/* Message */}
            <div className="enq__field enq__field--full">
              <label htmlFor="msg" className="enq__label">
                Your Message
              </label>
              <div className="enq__input-wrap">
                <textarea
                  id="msg"
                  className="enq__textarea"
                  placeholder="How can we help you?"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="enq__submit-row">
              <motion.button
                type="submit"
                className="enq__submit-btn"
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 18 }}
              >
                <span className="enq__btn-shine" aria-hidden="true" />
                <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                Submit Enquiry
              </motion.button>
              <p className="enq__privacy-note">
                <i className="fa-solid fa-lock" aria-hidden="true" />
                Your information is safe and will never be shared.
              </p>
            </div>

          </form>
        </motion.div>

      </div>
    </div>
  );
}

export default Enquiry;