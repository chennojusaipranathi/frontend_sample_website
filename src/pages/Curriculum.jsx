import "./Curriculum.css";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const EASE = [0.16, 1, 0.3, 1];

const steps = [
  { id: "01", icon: "📝", title: "Understanding and Writing a Literature Review",   subtitle: "Foundations, Types & Conducting Steps" },
  { id: "02", icon: "🔍", title: "Searching and Identifying Relevant Literature",    subtitle: "Academic Databases & Search Strategies" },
  { id: "03", icon: "📂", title: "Organizing and Analyzing Literature",              subtitle: "Synthesis Techniques & Software Integration" },
  { id: "04", icon: "✍️", title: "Writing the Literature Review",                   subtitle: "Structure, Clarity & Peer Review Methods" },
  { id: "05", icon: "✅", title: "Revising and Finalizing the Literature Review",    subtitle: "Editing Techniques & Academic Integrity" },
  { id: "06", icon: "🚶", title: "Entering the Field",                               subtitle: "Qualitative Ethics & Rapport Building" },
  { id: "07", icon: "❓", title: "Developing a Research Question",                   subtitle: "Identifying Gaps & Formulating Questions" },
  { id: "08", icon: "🎤", title: "Interview Methodologies",                          subtitle: "Structured, Semi-Structured & Design Logic" },
  { id: "09", icon: "🧪", title: "Pilot Studies & Instrument Refinement",            subtitle: "Testing Questionnaires & Feedback Loops" },
  { id: "10", icon: "🗺️", title: "Ethnographic Research Principles",                subtitle: "Participant Observation & Field Notes" },
  { id: "11", icon: "📋", title: "Report Submission and Feedback",                   subtitle: "Peer Review & Revision Strategies" },
  { id: "12", icon: "🧬", title: "Grounded Theory Application",                      subtitle: "Theoretical Frameworks & Data Coding" },
  { id: "13", icon: "📁", title: "Case Study Research Method",                       subtitle: "Design, Collection & Fieldwork Analysis" },
  { id: "14", icon: "🗣️", title: "Discourse Analysis",                              subtitle: "Principles, Practices & Textual Analysis" },
  { id: "15", icon: "📖", title: "Narrative Analysis",                               subtitle: "Data Collection & Research Applications" },
];

/* Accent color per phase */
const phaseAccent = (index) => {
  if (index < 5)  return { color: "var(--clr-primary,#6C63FF)",  rgb: "108,99,255"  };
  if (index < 10) return { color: "var(--clr-secondary,#00D4FF)", rgb: "0,212,255"   };
  return           { color: "var(--clr-accent,#FF6B9D)",          rgb: "255,107,157" };
};

/* Phase labels */
const phaseLabel = (index) => {
  if (index === 0)  return "Phase 1 — Foundations";
  if (index === 5)  return "Phase 2 — Fieldwork";
  if (index === 10) return "Phase 3 — Advanced Methods";
  return null;
};

/* Individual animated timeline item */
function TimelineItem({ step, index }) {
  const ref  = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isLeft = index % 2 === 0;
  const accent = phaseAccent(index);
  const label  = phaseLabel(index);

  const cardVariant = {
    hidden:  { opacity: 0, x: isLeft ? -48 : 48, y: 16 },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.7, ease: EASE } },
  };

  const circleVariant = {
    hidden:  { opacity: 0, scale: 0.5 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.34,1.56,0.64,1] } },
  };

  return (
    <div ref={ref} className="timelineItem__wrapper">

      {/* Phase label */}
      {label && (
        <motion.div
          className="phase-label"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
          style={{ "--ph-color": accent.color, "--ph-rgb": accent.rgb }}
        >
          <span className="phase-label__dot" aria-hidden="true" />
          {label}
        </motion.div>
      )}

      <div className={`timelineItem ${isLeft ? "left" : "right"}`}>

        {/* Step circle */}
        <motion.div
          className="stepCircle"
          style={{ "--step-color": accent.color, "--step-rgb": accent.rgb }}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={circleVariant}
        >
          {step.id}
        </motion.div>

        {/* Card */}
        <motion.div
          className="curriculumCard"
          style={{ "--card-accent": accent.color, "--card-rgb": accent.rgb }}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={cardVariant}
          whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
        >
          {/* Gradient border */}
          <div className="curriculumCard__border" aria-hidden="true" />

          {/* Corner glow */}
          <div className="curriculumCard__glow" aria-hidden="true" />

          <motion.div
            className="iconBox"
            whileHover={{ scale: 1.12, rotate: -6 }}
            transition={{ type: "spring", stiffness: 380, damping: 16 }}
          >
            {step.icon}
          </motion.div>

          <div className="cardContent">
            <div className="cardContent__number">Module {step.id}</div>
            <h2>{step.title}</h2>
            <p>{step.subtitle}</p>
            <span className="status">
              <span className="status__dot" aria-hidden="true" />
              Module Credit · Validated 2026
            </span>
          </div>

        </motion.div>

      </div>
    </div>
  );
}

function Curriculum() {

  const btnRef  = useRef(null);
  const btnView = useInView(btnRef, { once: true, margin: "-40px" });

  return (
    <section className="curriculumSection">

      {/* Ambient orbs */}
      <div className="curr__orb curr__orb--1" aria-hidden="true" />
      <div className="curr__orb curr__orb--2" aria-hidden="true" />
      <div className="curr__grid" aria-hidden="true" />

      {/* Header */}
      <motion.div
        className="headingSection"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div className="headingSection__eyebrow">
          <span className="headingSection__eyebrow-dot" aria-hidden="true" />
          15 Modules · 60 Days
        </div>

        <h1>
          Course <span className="headingSection__grad">Structure</span>
        </h1>

        <p>
          A comprehensive 15-class framework synthesized for professionals mastering
          advanced computational techniques and research methods.
        </p>

        {/* Phase legend */}
        <div className="phase-legend">
          {[
            { label: "Foundations",      color: "var(--clr-primary,#6C63FF)" },
            { label: "Fieldwork",        color: "var(--clr-secondary,#00D4FF)" },
            { label: "Advanced Methods", color: "var(--clr-accent,#FF6B9D)" },
          ].map(({ label, color }) => (
            <div className="phase-legend__item" key={label}>
              <span className="phase-legend__dot" style={{ background: color }} aria-hidden="true" />
              {label}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Timeline */}
      <div className="timeline">
        <div className="timelineLine" aria-hidden="true">
          <div className="timelineLine__fill" aria-hidden="true" />
        </div>

        {steps.map((step, index) => (
          <TimelineItem key={step.id} step={step} index={index} />
        ))}
      </div>

      {/* CTA */}
      <motion.div
        className="request"
        ref={btnRef}
        initial={{ opacity: 0, y: 28 }}
        animate={btnView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <motion.button
          className="request-btn"
          whileHover={{ scale: 1.04, y: -4 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 360, damping: 18 }}
        >
          <span className="request-btn__shine" aria-hidden="true" />
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M9 2v10M5 8l4 4 4-4M3 15h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Request Full Syllabus
        </motion.button>
      </motion.div>

    </section>
  );
}

export default Curriculum;