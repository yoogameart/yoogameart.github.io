import styles from './Card.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretRight } from '@fortawesome/free-solid-svg-icons';

export default function Card({ title, subtitle, href, image }) {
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
        <h2 className={styles.title}>{title}</h2>

        <span className={styles.subtitle}>
          {subtitle}
          <span className={styles.arrow}> <FontAwesomeIcon icon={faCaretRight} />  </span>
        </span>
      </div>
    </a>
  );
}