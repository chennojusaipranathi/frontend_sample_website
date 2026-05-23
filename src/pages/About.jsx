import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import './About.css';
import PageTransition from "../components/PageTransition";

const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const highlights = [
  { icon: "fa-clock", text: "36–50 hours of structured learning" },
  { icon: "fa-chart-bar", text: "Focus on data literacy, AI & statistics" },
  { icon: "fa-flask", text: "Applied capstone project" },
  { icon: "fa-medal", text: "Gold Medal recognition" },
  { icon: "fa-book-open", text: "Global publication opportunities" },
  { icon: "fa-user-tie", text: "Mentorship from policy experts" },
];

function About() {
  return (
      <PageTransition>
    <section className="aboutPage" id="about">

      {/* Cinematic Background */}
      <div className="about-grid" />
      <div className="about-noise" />

      {/* Floating Lights */}
      <motion.div
        className="about-orb about-orb--one"
        animate={{
          y: [-20, 20],
          x: [-10, 20],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="about-orb about-orb--two"
        animate={{
          y: [20, -20],
          x: [10, -20],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />

      <div className="container aboutInner">

        {/* HERO */}
        <motion.div
          className="about-hero"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >

          <motion.div
            className="about-chip"
            variants={fadeUp}
            custom={0}
          >
            <i className="fa-solid fa-building-columns" />
            About the Institute
          </motion.div>

          <motion.h1
            className="about-title"
            variants={fadeUp}
            custom={1}
          >
            About <span className="grad-text">IISPPR Academy</span>
          </motion.h1>

          <motion.p
            className="about-body"
            variants={fadeUp}
            custom={2}
          >
            The
            <strong className="about-strong">
              {" "}International Institute of SDGs & Public Policy Research (IISPPR)
            </strong>
            {" "}offers a globally structured online program in Public Policy & Data Science,
            designed for students, professionals, and aspiring researchers.
          </motion.p>

          <motion.p
            className="about-body"
            variants={fadeUp}
            custom={3}
          >
            This flagship course blends rigorous policy analysis with practical data science
            tools, helping learners understand how policies are shaped and how to influence
            them using data, research, and effective communication.
          </motion.p>

        </motion.div>

        {/* HIGHLIGHTS */}
        <motion.div
          className="about-highlights-wrap"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
        >

          <div className="about-chip">
            <i className="fa-solid fa-star" />
            Program Highlights
          </div>

          <div className="about-highlights-grid">

            {highlights.map(({ icon, text }, i) => (

              <Tilt
                key={text}
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={1400}
                scale={1.02}
                transitionSpeed={1500}
                glareEnable={true}
                glareMaxOpacity={0.15}
                className="tilt-wrapper"
              >

                <motion.div
                  className="about-highlight-card"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >

                  <div className="card-glow" />

                  <div className="about-highlight-icon">
                    <i className={`fa-solid ${icon}`} />
                  </div>

                  <p className="about-highlight-text">
                    {text}
                  </p>

                </motion.div>

              </Tilt>

            ))}

          </div>

        </motion.div>

        {/* WHY SECTION */}
        <Tilt
          tiltMaxAngleX={5}
          tiltMaxAngleY={5}
          perspective={1800}
          scale={1.01}
          transitionSpeed={1500}
          glareEnable={true}
          glareMaxOpacity={0.12}
        >

          <motion.div
            className="about-why"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >

            <div className="about-why-bar" />

            <div className="about-why-inner">

              <div className="about-why-left">

                <div className="about-chip">
                  <i className="fa-solid fa-lightbulb" />
                  Why This Program Matters
                </div>

                <i className="fa-solid fa-quote-left about-why-quote-icon" />

              </div>

              <p className="about-why-text">
                In a world where policy decisions shape education, governance,
                and climate action, IISPPR empowers learners to
                <span className="grad-text"> decode complex systems</span>,
                apply data responsibly, and communicate insights that create
                <span className="grad-text"> real-world impact.</span>
              </p>

            </div>

          </motion.div>

        </Tilt>

      </div>

    </section>
      </PageTransition>
  );
}

export default About;