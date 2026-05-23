import { motion } from "framer-motion";

const variants = {
  initial: {
    opacity: 0,
    scale: 1.08,
    y: 120,
    rotateX: 8,
    filter: "blur(18px)",
  },

  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",

    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },

  exit: {
    opacity: 0,
    scale: 0.92,
    y: -120,
    rotateX: -8,
    filter: "blur(20px)",

    transition: {
      duration: 0.7,
      ease: [0.7, 0, 0.84, 0],
    },
  },
};

function PageTransition({ children }) {
  return (
    <motion.div
      className="page-transition"
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

export default PageTransition;