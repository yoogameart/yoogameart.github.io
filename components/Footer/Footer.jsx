import styles from './Footer.module.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCopyright, faHeart, faFilm, faCube, faStore, faImage, faEnvelope, faGift, faGraduationCap, } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faXTwitter, faYoutube, faItchIo, faBluesky } from '@fortawesome/free-brands-svg-icons';


// ─── Edit footer columns here ──────────────────
const columns = [
  {
    title: 'Archive',
    links: [
      { label: 'Showcase', href: '/showcase/', icon: faFilm },
      { label: 'Assets', href: '/collection/', icon: faGift },
      { label: 'Learn', href: '/notes/', icon: faGraduationCap },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Email Kasun', href: 'mailto:kasunmiu@gmail.com', icon: faEnvelope },
      { label: 'Itch.io', href: 'https://yoogameart.itch.io/', icon: faItchIo },
      { label: 'Fab', href: 'https://www.fab.com/sellers/Yoo%20Game%20Art', icon: faStore },
      { label: 'Pixabay', href: 'https://pixabay.com/users/52150243/', icon: faImage },
      { label: 'Sketchfab', href: 'https://sketchfab.com/YooGameArt', icon: faCube },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/yoogameart', icon: faLinkedin },
      { label: 'X', href: 'https://x.com/YooGameArt', icon: faXTwitter },
      { label: 'BlueSky', href: 'https://bsky.app/profile/yoogameart.bsky.social', icon: faBluesky },
      { label: 'YouTube', href: 'https://www.youtube.com/@YooGameArt', icon: faYoutube },
    ],
  },
];
// ───────────────────────────────────────────────

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>

        {/* Top: brand + link columns */}
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logoRow}>
              <img
                src="/yoo.svg"
                alt="Yoo"
                width={36}
                height={36}
              />
              <span className={styles.logoName}>
                <span className={styles.logoAccent}>Game Art</span>
              </span>
            </div>

            <p className={styles.tagline}>
              Yoo Game Art is no longer active. Its assets, articles and videos are here for other developers to use.
            </p>
          </div>

          <div className={styles.cols}>
            {columns.map((col) => (
              <div key={col.title} className={col.title === 'Connect' ? styles.connect : styles.col}>
                <span className={styles.colTitle}>{col.title}</span>
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={styles.colLink}
                  >
                    <FontAwesomeIcon icon={link.icon} className={styles.colLinkIcon} />
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom: copyright + badge */}
        <div className={styles.bottom}>
          <p className={styles.copy}>
            <span className={styles.accentDot}>  <FontAwesomeIcon icon={faCopyright} /></span> {year} <a href="https://kasunmiu.github.io/">Kasun Miuranga</a>.
            All rights reserved.
          </p>
          <span className={styles.badge}>Made with <FontAwesomeIcon icon={faHeart} /></span>
        </div>

      </div>
    </footer>
  );
}
