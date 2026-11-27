import BackToTop from '../components/BackToTop/BackToTop';
import '../styles/globals.css';
import '../styles/archive.css';
import '@fortawesome/fontawesome-svg-core/styles.css';

export default function App({ Component, pageProps }) {
  return <>
    <Component {...pageProps} />
    <BackToTop />
  </>;
}
