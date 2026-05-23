import './HomeAbout.css';
import { motion } from 'motion/react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

function HomeAbout() {
  return (
    <section className="homeAboutSection">
      {/* Ambient orbs */}
      <div className="ha-orb ha-orb--left" aria-hidden="true" />
      <div className="ha-orb ha-orb--right" aria-hidden="true" />

      <div className="container homeAboutInner">

        {/* Header */}
        <motion.div
          className="ha-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.span className="eyebrow" variants={fadeUp} custom={0}>
            <i className="fa-solid fa-house" />
            About the Course
          </motion.span>

          <motion.h2 className="ha-title" variants={fadeUp} custom={1}>
            Shaping the Future of{' '}
            <span className="grad-text">Excellence</span>
          </motion.h2>

          <motion.div className="ha-title-underline" variants={fadeUp} custom={2} />
        </motion.div>

        {/* Image */}
        <motion.div
          className="ha-image-wrap"
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Glow ring behind image */}
          <div className="ha-img-glow" aria-hidden="true" />

          <div className="ha-img-frame">
            <img
              src="https://iisppracademy.com/aboutimg2.png"
              alt="About the Course"
              className="ha-img"
            />
            {/* Overlay shimmer on hover — pure CSS */}
          </div>

          {/* Floating badge */}
          <motion.div
            className="ha-badge glass"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="ha-badge-dot" />
            <span className="ha-badge-text">Premium Curriculum</span>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

export default HomeAbout;