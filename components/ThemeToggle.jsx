import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try {
      localStorage.setItem('yoo-theme', theme);
    } catch {
      // The theme still applies for this page when storage is unavailable.
    }
  }

  return <button className="themeToggle" type="button" onClick={toggleTheme}>
    <span className="toDark"><FontAwesomeIcon icon={faMoon} /> <span className="visuallyHidden">Dark mode</span></span>
    <span className="toLight"><FontAwesomeIcon icon={faSun} /> <span className="visuallyHidden">Light mode</span></span>
  </button>;
}
