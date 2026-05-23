import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import './Publication.css';

const fadeUp = {
  hidden:   { opacity: 0, y: 36 },
  visible:  (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  }),
};

const benefits = [
  {
    icon: "fa-globe",
    title: "Global Reach",
    desc: "Your work will be part of a globally accessible, citable book available worldwide.",
  },
  {
    icon: "fa-award",
    title: "Academic Credibility",
    desc: "Gain academic recognition and showcase your expertise to a professional audience.",
  },
  {
    icon: "fa-chart-line",
    title: "Research Profile",
    desc: "Strengthen your research profile with a recognised, ISBN-registered publication.",
  },
  {
    icon: "fa-lightbulb",
    title: "Curated Volume",
    desc: "Contribute to a curated volume featuring the top ideas in public policy research.",
  },
];

function Publication() {
  const navigate = useNavigate();

  function handleGetCourse() {
    navigate("/getCourse");
  }

  return (
    <section className="pubSection">
      {/* Ambient orbs */}
      <div className="pub-orb pub-orb--tl" aria-hidden="true" />
      <div className="pub-orb pub-orb--br" aria-hidden="true" />

      <div className="container pubInner">

        {/* ── Header ── */}
        <motion.div
          className="pub-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          {/* Book icon */}
          <motion.div className="pub-icon" variants={fadeUp} custom={0}>
            <i className="fa-solid fa-book-open" />
          </motion.div>

          <motion.span className="eyebrow" variants={fadeUp} custom={1}>
            <i className="fa-solid fa-star" />
            Publication Opportunity
          </motion.span>

          <motion.h2 className="pub-title" variants={fadeUp} custom={2}>
            Publish with{" "}
            <span className="grad-text">IISPPR</span>
          </motion.h2>

          <motion.p className="pub-subtitle" variants={fadeUp} custom={3}>
            At the International Institute of SDGs and Public Policy Research, we believe
            learning should lead to{" "}
            <strong className="pub-highlight">real-world recognition.</strong>
          </motion.p>
        </motion.div>

        {/* ── Main content card ── */}
        <motion.div
          className="pub-card glass-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Intro paragraph */}
          <p className="pub-body">
            We're offering a unique platform for{" "}
            <span className="pub-highlight">outstanding contributors.</span>{" "}
            The Top Selected Papers from this course will be published as official Book Chapters
            under IISPPR's own publication, complete with an{" "}
            <span className="pub-highlight">ISBN-registered book launch.</span>
          </p>

          {/* Divider */}
          <div className="divider" />

          {/* Benefits grid */}
          <div className="pub-benefits">
            {benefits.map(({ icon, title, desc }, i) => (
              <motion.div
                key={title}
                className="pub-benefit"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
              >
                <div className="pub-benefit-icon">
                  <i className={`fa-solid ${icon}`} />
                </div>
                <div>
                  <p className="pub-benefit-title">{title}</p>
                  <p className="pub-benefit-desc">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <div className="divider" />

          {/* Quote banner */}
          <motion.div
            className="pub-quote"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <i className="fa-solid fa-quote-left pub-quote-icon" aria-hidden="true" />
            <p className="pub-quote-text">
              Only the best articles make it — challenge yourself to be among them.{" "}
              <span className="grad-text">Your research. Your voice. Published.</span>
            </p>
          </motion.div>
        </motion.div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <button className="btn btn-primary pub-cta" onClick={handleGetCourse}>
            <i className="fa-solid fa-rocket" />
            Get Course Now
          </button>
        </motion.div>

      </div>
    </section>
  );
}

export default Publication;