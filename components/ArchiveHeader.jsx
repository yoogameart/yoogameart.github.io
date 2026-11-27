import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function ArchiveHeader({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <a className="skip" href="#top">Skip to content</a>
    <header onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
    }} onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        event.currentTarget.querySelector('.menuToggle').focus();
      }
    }}><div className="wrap bar"><a className="brand" href="/#top" onClick={() => setMenuOpen(false)}><img src="/yoo.svg" alt="" /><span>Yoo <b>Game Art</b></span></a>
      <button type="button" className="menuToggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen} aria-controls="mainNav" onClick={() => setMenuOpen(!menuOpen)}>
        <span aria-hidden="true" />
      </button>
      <nav id="mainNav" data-open={menuOpen} aria-label="Main navigation" onClick={() => setMenuOpen(false)}><a href="/collection/" aria-current={active === "collection" ? "page" : undefined}>Collection</a><a href="/notes/" aria-current={active === "notes" ? "page" : undefined}>Notes</a><a href="/showcase/" aria-current={active === "showcase" ? "page" : undefined}>Showcase</a></nav>
      <ThemeToggle />
    </div></header>
  </>;
}
