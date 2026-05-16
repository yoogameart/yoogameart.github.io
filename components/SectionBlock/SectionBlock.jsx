import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretRight } from '@fortawesome/free-solid-svg-icons';
import styles from './SectionBlock.module.css';

export default function SectionBlock({ id, label, title,icon, viewAllHref, viewAllLabel = 'View all', children, columns = 3 }) {
    return (
        <section className={styles.section} id={id}>
            <div className={styles.header}>
                <div>
                    <span className={styles.label}>{label}</span>
                    <h2 className={styles.title}>
                        {icon && <FontAwesomeIcon icon={icon} className={styles.titleIcon} />}
                        {title}
                    </h2>

                </div>
                {viewAllHref && (
                    <a href={viewAllHref} target="_blank" rel="noopener noreferrer" className={styles.viewAll}>
                        View all  <FontAwesomeIcon icon={faCaretRight} />
                    </a>
                )}
            </div>
            <div className={styles.accentLine} />
            <div className={styles.grid} style={{ '--cols': columns }}>
                {children}
            </div>
        </section>
    );
}