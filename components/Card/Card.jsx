import styles from './Card.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGamepad,
  faGift,
  faGraduationCap,
  faCaretRight,
} from '@fortawesome/free-solid-svg-icons';

export default function Card({ title, subtitle, href, image }) {
  const getIcon = (title) => {
    switch (title) {
      case 'Services':
        return faGamepad;
      case 'Assets':
        return faGift;
      case 'Learn':
        return faGraduationCap;
      default:
        return faCaretRight;
    }
  };

  return (
    <a
      href={href}
      rel="noopener noreferrer"
      className={styles.card}
    >
      {image && (
        <div
          className={styles.bg}
          style={{ backgroundImage: `url(${image})` }}
        />
      )}

      <div className={styles.overlay} />
      <div className={styles.glass} />
      <div className={styles.content}>
        <span className={styles.icon}>
          <FontAwesomeIcon icon={getIcon(title)} />
        </span>

        <h2 className={styles.title}>{title}</h2>

        <span className={styles.subtitle}>
          {subtitle}
          <span className={styles.arrow}> <FontAwesomeIcon icon={faCaretRight} />  </span>
        </span>
      </div>
    </a>
  );
}