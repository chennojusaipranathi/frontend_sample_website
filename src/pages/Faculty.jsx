import './Faculty.css';
import Card from './Card';
import { motion } from 'framer-motion';

const facultyData = [
  {
    id: 1,
    name: 'Dr. Areiba Arif',
    role: 'Assistant Professor',
    university: 'Jindal Global Business School',
    image: 'https://jgu.edu.in/jgbs/storage/321/Areiba-Arif.webp',
    shortBio: 'Specializes in public policy, health systems, and policy implementation.',
    expertise: ['Health Policy', 'Mental Health', 'Migration'],
  },
  {
    id: 2,
    name: 'Prof. Syed Shariq Husain',
    role: 'Assistant Professor',
    university: 'Jindal School of Government',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa_8r3L_X_FYJegYmoWbKR64LjebELyUodqQ&s',
    shortBio: 'Focuses on complex systems, machine learning, and computational social science.',
    expertise: ['Network Science', 'Data Science', 'Public Policy'],
  },
  {
    id: 3,
    name: 'Dr. Faiz Noor Khan Yusufi',
    role: 'Assistant Professor',
    university: 'AMU Aligarh',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4US-qS-hQVDKVXGIX8cEbyQfagdoYxuNHYQ&s',
    shortBio: 'Expert in biostatistics, operations research, and statistical analysis.',
    expertise: ['Biostatistics', 'Operations Research', 'Analytics'],
  },
];

const EASE = [0.16, 1, 0.3, 1];

const headerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

function Faculty() {
  return (
    <div className="facultyPage">

      {/* Ambient orbs */}
      <div className="facultyPage__orb facultyPage__orb--1" aria-hidden="true" />
      <div className="facultyPage__orb facultyPage__orb--2" aria-hidden="true" />
      <div className="facultyPage__orb facultyPage__orb--3" aria-hidden="true" />
      <div className="facultyPage__grid" aria-hidden="true" />

      {/* Section header */}
      <motion.div
        className="expert"
        variants={headerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div className="expert__eyebrow" variants={fadeUp}>
          <span className="expert__eyebrow-dot" aria-hidden="true" />
          Distinguished Scholars
        </motion.div>

        <motion.h1 variants={fadeUp}>
          Our Expert <span className="expert__title-grad">Faculty</span>
        </motion.h1>

        <motion.p variants={fadeUp}>
          Learn from distinguished scholars and practitioners bringing decades of
          experience from top global institutions.
        </motion.p>
      </motion.div>

      {/* Cards grid */}
      <motion.div
        className="facultyCards"
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {facultyData.map((faculty, index) => (
          <Card
            key={faculty.id}
            id={faculty.id}
            name={faculty.name}
            role={faculty.role}
            university={faculty.university}
            image={faculty.image}
            bio={faculty.shortBio}
            expertise={faculty.expertise}
            index={index}
          />
        ))}
      </motion.div>

    </div>
  );
}

export default Faculty;