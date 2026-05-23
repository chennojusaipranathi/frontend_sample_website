import { useNavigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import './Footer.css';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const socials = [
  { icon: "fa-facebook-f",  href: "#", label: "Facebook"  },
  { icon: "fa-instagram",   href: "#", label: "Instagram" },
  { icon: "fa-twitter",     href: "#", label: "Twitter"   },
  { icon: "fa-youtube",     href: "#", label: "YouTube"   },
  { icon: "fa-linkedin-in", href: "#", label: "LinkedIn"  },
];

const quickLinks = [
  { label: "Home",        to: "/"           },
  { label: "About",       to: "/about"      },
  { label: "Curriculum",  to: "/curriculum" },
  { label: "Faculty",     to: "/faculty"    },
  { label: "Admissions",  to: "/admissions" },
  { label: "Enquiry",     to: "/enquiry"    },
];

const contactItems = [
  { icon: "fa-envelope",  text: "info@iisppracademy.com" },
  { icon: "fa-phone",     text: "+91 00000 00000"        },
  { icon: "fa-location-dot", text: "Hyderabad, Telangana, India" },
];

function Footer() {
  const navigate = useNavigate();

  function handleClaim() {
    navigate("/getCourse");
  }

  return (
    <footer className="footer">
      {/* Top gradient line (from App.css footer::before pattern) */}
      <div className="footer-topline" aria-hidden="true" />

      {/* Ambient orbs */}
      <div className="footer-orb footer-orb--left"  aria-hidden="true" />
      <div className="footer-orb footer-orb--right" aria-hidden="true" />

      {/* ── CTA Banner ── */}
      <div className="container">
        <motion.div
          className="footer-cta glass-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="footer-cta-text">
            <span className="footer-cta-rocket">🚀</span>
            <div>
              <p className="footer-cta-heading">Claim Pre-Launch Offer Now</p>
              <p className="footer-cta-sub">Limited seats available — lock in your spot today.</p>
            </div>
          </div>
          <button className="btn btn-primary footer-cta-btn" onClick={handleClaim}>
            Claim Now
          </button>
        </motion.div>

        {/* ── Divider ── */}
        <div className="divider" />

        {/* ── Main columns ── */}
        <div className="footer-grid">

          {/* Brand column */}
          <motion.div
            className="footer-brand"
            initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp} custom={0}
          >
            <div className="footer-logo">
              <span className="grad-text">IISPPR</span>
              <span className="footer-logo-sub">Academy</span>
            </div>
            <p className="footer-brand-desc">
              Empowering students with world-class education and a premium curriculum built for the future.
            </p>
            <div className="footer-socials">
              {socials.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="footer-social-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={`fa-brands ${icon}`} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            className="footer-col"
            initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp} custom={1}
          >
            <h6 className="footer-col-title">Quick Links</h6>
            <ul className="footer-links">
              {quickLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="footer-link">
                    <i className="fa-solid fa-chevron-right footer-link-arrow" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            className="footer-col"
            initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp} custom={2}
          >
            <h6 className="footer-col-title">Contact Us</h6>
            <ul className="footer-contact-list">
              {contactItems.map(({ icon, text }) => (
                <li key={text} className="footer-contact-item">
                  <span className="footer-contact-icon">
                    <i className={`fa-solid ${icon}`} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

        {/* ── Bottom bar ── */}
        <div className="divider" />
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <p className="footer-copy">
            © {new Date().getFullYear()} IISPPR Academy. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-link">Privacy Policy</a>
            <span className="footer-bottom-dot" />
            <a href="#" className="footer-link">Terms of Service</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;