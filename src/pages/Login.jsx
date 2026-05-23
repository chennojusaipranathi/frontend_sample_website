// pages/Login.jsx

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import "./Login.css";

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE,
      delay,
    },
  },
});

const roleContent = {
  student: {
    title: "Student Login",
    subtitle: "Access Student Hub",
    button: "Access Dashboard",
    icon: "fa-solid fa-user-graduate",
  },

  admin: {
    title: "Admin Login",
    subtitle: "Security Command Center",
    button: "Access Root Panel",
    icon: "fa-solid fa-shield-halved",
  },

  coordinate: {
    title: "Coordinator Login",
    subtitle: "Admission Command Center",
    button: "Enter Dashboard",
    icon: "fa-solid fa-users-gear",
  },
};

function Login() {
  const [role, setRole] = useState("student");

  const formRef = useRef(null);

  const formView = useInView(formRef, {
    once: true,
    margin: "-60px",
  });

  const currentRole = roleContent[role];

  return (
    <div className="login-page">

      {/* Overlay */}
      <div className="login__overlay" aria-hidden="true" />

      {/* Ambient Orbs */}
      <div className="login__orb login__orb--1" aria-hidden="true" />
      <div className="login__orb login__orb--2" aria-hidden="true" />

      <div className="login__inner">

        {/* LEFT CONTENT */}
        <motion.div
          className="login__left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >

          <motion.div
            className="login__eyebrow"
            variants={fadeUp(0)}
          >
            <span className="login__eyebrow-dot" />
            Secure Portal
          </motion.div>

          <motion.h1
            className="login__heading"
            variants={fadeUp(0.08)}
          >
            Welcome<br />
            <span className="login__heading-grad">Back</span>
          </motion.h1>

          <motion.p
            className="login__subtext"
            variants={fadeUp(0.16)}
          >
            Access your personalized academic dashboard,
            manage records, and stay connected with the
            IISPPR ecosystem securely.
          </motion.p>

          <motion.div
            className="login__feature-list"
            variants={fadeUp(0.24)}
          >

            <div className="login__feature-item">
              <div className="login__feature-icon">
                <i className="fa-solid fa-lock" />
              </div>

              <div>
                <h4>End-to-End Security</h4>
                <p>Protected authentication system</p>
              </div>
            </div>

            <div className="login__feature-item">
              <div className="login__feature-icon">
                <i className="fa-solid fa-bolt" />
              </div>

              <div>
                <h4>Fast Dashboard Access</h4>
                <p>Optimized secure login experience</p>
              </div>
            </div>

            <div className="login__feature-item">
              <div className="login__feature-icon">
                <i className="fa-solid fa-globe" />
              </div>

              <div>
                <h4>Access Anywhere</h4>
                <p>Responsive multi-device support</p>
              </div>
            </div>

          </motion.div>

          <motion.div
            className="login__trust"
            variants={fadeUp(0.36)}
          >
            <span className="login__trust-badge">
              🔒 Secure Access
            </span>

            <span className="login__trust-badge">
              ⚡ Fast Authentication
            </span>

            <span className="login__trust-badge">
              🌍 24/7 Availability
            </span>
          </motion.div>

        </motion.div>

        {/* RIGHT FORM CARD */}
        <motion.div
          className="login__card"
          ref={formRef}
          initial={{ opacity: 0, x: 48, y: 20 }}
          animate={formView ? { opacity: 1, x: 0, y: 0 } : {}}
          transition={{
            duration: 0.75,
            ease: EASE,
            delay: 0.1,
          }}
        >

          <div className="login__card-border" />
          <div className="login__card-glow" />

          {/* Role Buttons */}
          <div className="login__roles">

            <button
              className={`login__role-btn ${role === "student" ? "active" : ""}`}
              onClick={() => setRole("student")}
            >
              Student
            </button>

            <button
              className={`login__role-btn ${role === "admin" ? "active" : ""}`}
              onClick={() => setRole("admin")}
            >
              Admin
            </button>

            <button
              className={`login__role-btn ${role === "coordinate" ? "active" : ""}`}
              onClick={() => setRole("coordinate")}
            >
              Coordinator
            </button>

          </div>

          <AnimatePresence mode="wait">

            <motion.div
              key={role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >

              {/* Header */}
              <div className="login__header">

                <div className="login__icon-wrap">
                  <i className={currentRole.icon} />
                </div>

                <h2 className="login__title">
                  {currentRole.title}
                </h2>

                <p className="login__subtitle">
                  {currentRole.subtitle}
                </p>

              </div>

              {/* Form */}
              <form className="login__form">

                <div className="login__field">
                  <label className="login__label">
                    Email Address
                  </label>

                  <div className="login__input-wrap">
                    <i className="fa-regular fa-envelope login__input-icon" />

                    <input
                      type="text"
                      className="login__input"
                      placeholder="name@iisppr.edu"
                      required
                    />
                  </div>
                </div>

                <div className="login__field">
                  <label className="login__label">
                    Password
                  </label>

                  <div className="login__input-wrap">
                    <i className="fa-solid fa-lock login__input-icon" />

                    <input
                      type="password"
                      className="login__input"
                      defaultValue="abcd"
                      required
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  className="login__submit-btn"
                  whileHover={{ scale: 1.03, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{
                    type: "spring",
                    stiffness: 360,
                    damping: 18,
                  }}
                >
                  <span className="login__btn-shine" />

                  <i className="fa-solid fa-arrow-right-to-bracket" />

                  {currentRole.button}
                </motion.button>

                <p className="login__forgot">
                  Forgot your password? Click here
                </p>

              </form>

            </motion.div>

          </AnimatePresence>

        </motion.div>

      </div>
    </div>
  );
}

export default Login;