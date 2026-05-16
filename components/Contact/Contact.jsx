import Image from 'next/image';
import styles from './Contact.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

const email = "yoogameart@gmail.com";

const socials = [
  { label: "Itch.io",  url: "https://yoogameart.itch.io/",                        icon: "/itch-io-brands-solid.svg",   width: 20, height: 20 },
  { label: "LinkedIn", url: "https://www.linkedin.com/company/yoogameart",         icon: "/linkedin-brands.svg",        width: 20, height: 20 },
  { label: "X",        url: "https://x.com/YooGameArt",                           icon: "/x-twitter-brands-solid.svg", width: 20, height: 20 },
  { label: "BlueSky",  url: "https://bsky.app/profile/yoogameart.bsky.social",     icon: "/bluesky-brands-solid.svg",   width: 20, height: 20 },
  { label: "YouTube",  url: "https://www.youtube.com/@YooGameArt",                icon: "/youtube-brands.svg",         width: 22, height: 20 },
];

export default function Contact({id}) {
  return (
    <section className={styles.section} id={id}>
      <div className={styles.card}>
        <span className={styles.label}>Contact</span>
        <div className={styles.accentLine} />

        <div className={styles.emailRow}>
          <div className={styles.emailIconBox}>
            <FontAwesomeIcon icon={faEnvelope} />
          </div>
          <a href={`mailto:${email}`} className={styles.emailText}>
            {email}
          </a>
        </div>

        <span className={styles.socialsLabel}>Follow</span>
        <ul className={styles.socials}>
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label={s.label}>
                <Image src={s.icon} alt={s.label} width={s.width} height={s.height} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}