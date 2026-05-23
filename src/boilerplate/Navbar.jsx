import './Navbar.css';
import { useNavigate, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { to: '/about',       label: 'About' },
  { to: '/faculty',     label: 'Faculty' },
  { to: '/curriculum',  label: 'Curriculum' },
  { to: '/admissions',  label: 'Admissions' },
];

/* ── Framer Motion Variants ── */
const navbarVariants = {
  hidden:  { y: -80, opacity: 0 },
  visible: {
    y: 0, opacity: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  },
};

const linkContainerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
};

const linkItemVariants = {
  hidden:  { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

const drawerVariants = {
  hidden:  { x: '100%', opacity: 0 },
  visible: {
    x: 0, opacity: 1,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
  },
  exit: {
    x: '100%', opacity: 0,
    transition: { duration: 0.35, ease: [0.7, 0, 0.84, 0] }
  },
};

const drawerLinkVariants = {
  hidden:  { opacity: 0, x: 30 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { delay: 0.1 + i * 0.07, duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  }),
  exit: { opacity: 0, x: 20, transition: { duration: 0.2 } },
};

const overlayVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1,  transition: { duration: 0.3 } },
  exit:    { opacity: 0,  transition: { duration: 0.25 } },
};

/* ── Hamburger Icon ── */
function HamburgerIcon({ isOpen }) {
  return (
    <div className="hamburger-icon" aria-hidden="true">
      <motion.span
        animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.span
        animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

function Navbar() {
  const navigate   = useNavigate();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  /* scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* lock body scroll when drawer is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  function handleEnquire() {
    setMenuOpen(false);
    navigate('/enquiry');
  }

  function handleLogin() {
    setMenuOpen(false);
    navigate('/login');
  }

  return (
    <>
      <motion.nav
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
        variants={navbarVariants}
        initial="hidden"
        animate="visible"
        aria-label="Main navigation"
      >
        {/* Animated top-edge gradient line */}
        <div className="navbar__accent-line" aria-hidden="true" />

        <div className="navbar__inner">

          {/* ── Logo ── */}
          <NavLink className="navbar__brand" to="/homepage" aria-label="IISPPR Home">
            <motion.div
              className="navbar__logo"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <div className="navbar__logo-icon">
                <i className="fa-solid fa-earth-americas" aria-hidden="true" />
                <div className="navbar__logo-glow" aria-hidden="true" />
              </div>

              <div className="navbar__logo-text">
                <span className="navbar__logo-title">IISPPR</span>
                <span className="navbar__logo-subtitle">Academic Excellence</span>
              </div>
            </motion.div>
          </NavLink>

          {/* ── Desktop Nav Links ── */}
          <motion.ul
            className="navbar__links"
            variants={linkContainerVariants}
            initial="hidden"
            animate="visible"
            aria-label="Site navigation"
          >
            {navLinks.map(({ to, label }) => (
              <motion.li key={to} className="navbar__link-item" variants={linkItemVariants}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `navbar__link${isActive ? ' navbar__link--active' : ''}`
                  }
                >
                  {label}
                  <span className="navbar__link-underline" aria-hidden="true" />
                </NavLink>
              </motion.li>
            ))}
          </motion.ul>

          {/* ── Desktop Action Buttons ── */}
          <motion.div
            className="navbar__actions"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.button
              className="navbar__btn navbar__btn--login"
              onClick={handleLogin}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              aria-label="Login"
            >
              <i className="fa-solid fa-lock" aria-hidden="true" />
              Login
            </motion.button>

            <motion.button
              className="navbar__btn navbar__btn--enquire"
              onClick={handleEnquire}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              aria-label="Enquire now"
            >
              <span className="navbar__btn-glow" aria-hidden="true" />
              Enquire
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </motion.button>
          </motion.div>

          {/* ── Hamburger Toggle (mobile) ── */}
          <motion.button
            className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(prev => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            whileTap={{ scale: 0.9 }}
          >
            <HamburgerIcon isOpen={menuOpen} />
          </motion.button>

        </div>
      </motion.nav>

      {/* ── Mobile Overlay + Drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="navbar__overlay"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.div
              id="mobile-drawer"
              className="navbar__drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Drawer header */}
              <div className="drawer__header">
                <div className="navbar__logo">
                  <div className="navbar__logo-icon navbar__logo-icon--sm">
                    <i className="fa-solid fa-earth-americas" aria-hidden="true" />
                  </div>
                  <div className="navbar__logo-text">
                    <span className="navbar__logo-title">IISPPR</span>
                    <span className="navbar__logo-subtitle">Academic Excellence</span>
                  </div>
                </div>

                <motion.button
                  className="drawer__close"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true" />
                </motion.button>
              </div>

              {/* Drawer links */}
              <nav className="drawer__links" aria-label="Mobile navigation">
                {navLinks.map(({ to, label }, i) => (
                  <motion.div
                    key={to}
                    custom={i}
                    variants={drawerLinkVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <NavLink
                      to={to}
                      className={({ isActive }) =>
                        `drawer__link${isActive ? ' drawer__link--active' : ''}`
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{label}</span>
                      <i className="fa-solid fa-chevron-right drawer__link-arrow" aria-hidden="true" />
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* Drawer action buttons */}
              <motion.div
                className="drawer__actions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  className="navbar__btn navbar__btn--login drawer__btn-full"
                  onClick={handleLogin}
                >
                  <i className="fa-solid fa-lock" aria-hidden="true" />
                  Login
                </button>
                <button
                  className="navbar__btn navbar__btn--enquire drawer__btn-full"
                  onClick={handleEnquire}
                >
                  Enquire Now
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </button>
              </motion.div>

              {/* Decorative orbs inside drawer */}
              <div className="drawer__orb drawer__orb--1" aria-hidden="true" />
              <div className="drawer__orb drawer__orb--2" aria-hidden="true" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
