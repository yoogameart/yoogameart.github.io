import { useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCaretRight,
  faEnvelope,
  faGraduationCap,
  faGift,
  faGamepad,    // Contact
} from '@fortawesome/free-solid-svg-icons';

// ─── Edit nav links here ───────────────────────
const navLinks = [
  { label: 'Services', href: '#services', target: '', icon: faGamepad },
  { label: 'Assets', href: '#assets', target: '', icon: faGift },
  { label: 'Learn', href: '#learn', target: '', icon: faGraduationCap },
];

const ctaLabel = 'Contact';
const ctaHref = '#contact';
const ctaIcon = faEnvelope;
// ───────────────────────────────────────────────

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>

        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <Image src="/yoo.svg" alt="Yoo" width={36} height={36} priority />
          <span className={styles.logoName}>
            <span className={styles.logoAccent}>Game Art</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation">
          <ul className={styles.nav}>
            {navLinks.map((link) => (
              <li key={link.label}>

                <a href={link.href}
                  target={link.target}
                  rel="noopener noreferrer"
                  className={styles.navLink}
                >
                  <FontAwesomeIcon icon={link.icon} className={styles.navIcon} />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <a href={ctaHref} className={styles.cta}>
          <FontAwesomeIcon icon={ctaIcon} className={styles.ctaIcon} />
          {ctaLabel}
        </a>

        {/* Mobile burger */}
        <button
          className={styles.burger}
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span className={styles.burgerLine} style={open ? { transform: 'rotate(45deg) translate(4px, 4px)' } : {}} />
          <span className={styles.burgerLine} style={open ? { opacity: 0 } : {}} />
          <span className={styles.burgerLine} style={open ? { transform: 'rotate(-45deg) translate(4px, -4px)' } : {}} />
        </button>
      </div>

      {/* Mobile drawer */}
      <nav className={`${styles.mobileMenu} ${open ? styles.open : ''}`} aria-label="Mobile navigation">
        {navLinks.map((link) => (

          <a key={link.label}
            href={link.href}
            target={link.target}
            rel="noopener noreferrer"
            className={styles.mobileLink}
            onClick={() => setOpen(false)}
          >
            <FontAwesomeIcon icon={link.icon} className={styles.navIcon} />
            {link.label}
          </a>
        ))}
        <a href={ctaHref} className={styles.mobileLink} onClick={() => setOpen(false)}>
          <FontAwesomeIcon icon={ctaIcon} className={styles.navIcon} />
          {ctaLabel}
          <FontAwesomeIcon icon={faCaretRight} />
        </a>
      </nav>
    </header>
  );
}