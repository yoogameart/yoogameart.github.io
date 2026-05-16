import styles from './MiniCard.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp, faArrowUpRightFromSquare, faEnvelope } from '@fortawesome/free-solid-svg-icons';

export default function MiniCard({ icon, tag, title, description, href, color = 'amber', image }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.card}>

      {/* Left: icon + text */}
      <div className={styles.left}>
        <div className={styles.iconRow}>
          <div className={`${styles.iconWrap} ${styles[color]}`}>
            <div className={styles.iconBg} />
            <div className={styles.iconGlow}>{icon}</div>
            <div className={styles.iconMain}>{icon}</div>
          </div>
          <h3 className={styles.title}>{title}</h3>
        </div>
        {tag && <span className={styles.tag}>{tag}</span>}
        <p className={styles.desc}>{description}</p>
      </div>

      {/* Right: image panel */}
      <div className={styles.right}>
        <div
          className={`${styles.imgPanel} ${!image ? styles[color + 'Bg'] : ''}`}
          style={image ? { backgroundImage: `url(${image})` } : {}}
        />
        <div className={styles.imgOverlay} />
      </div>

      {/* Corner arrow */}
      <div className={styles.arrowBox}>
        <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
      </div>

    </a>
  );
}