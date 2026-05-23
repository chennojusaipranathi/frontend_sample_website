import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

const cardVariants = {
  hidden:  { opacity: 0, y: 48, scale: 0.96 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.7, ease: EASE } },
};

function Card({ id, name, role, university, image, bio, expertise, index }) {

  /* Cycle through accent colors per card */
  const accents = [
    { color: '#6C63FF', rgb: '108,99,255' },
    { color: '#00D4FF', rgb: '0,212,255'  },
    { color: '#FF6B9D', rgb: '255,107,157'},
  ];
  const accent = accents[index % accents.length];

  return (
    <motion.div
      className="facultyCard"
      variants={cardVariants}
      style={{
        '--fc-accent':     accent.color,
        '--fc-accent-rgb': accent.rgb,
      }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      {/* Gradient top bar */}
      <div className="facultyCard__bar" aria-hidden="true" />

      {/* Corner glow */}
      <div className="facultyCard__glow" aria-hidden="true" />

      {/* Image */}
      <div className="facultyCard__img-wrap">
        <img
          src={image}
          alt={name}
          className="facultyCard__img"
          loading="lazy"
        />
        <div className="facultyCard__img-overlay" aria-hidden="true" />

        {/* Role badge over image */}
        <div className="facultyCard__role-badge">{role}</div>
      </div>

      {/* Body */}
      <div className="facultyCard__body">

        {/* Name + university */}
        <div className="facultyCard__meta">
          <h5 className="facultyCard__name">{name}</h5>
          <p className="facultyCard__university">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M6 1L1 4l5 3 5-3-5-3zM1 7l5 3 5-3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
            </svg>
            {university}
          </p>
        </div>

        {/* Bio */}
        <p className="facultyCard__bio">{bio}</p>

        {/* Expertise tags */}
        <div className="facultyCard__tags">
          {expertise.map((tag, i) => (
            <span key={i} className="facultyCard__tag">{tag}</span>
          ))}
        </div>

        {/* CTA */}
        <Link
          to={`/faculty/#${id}`}
          className="facultyCard__btn"
          aria-label={`View more details about ${name}`}
        >
          <span className="facultyCard__btn-shine" aria-hidden="true" />
          View Profile
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>

      </div>
    </motion.div>
  );
}

export default Card;