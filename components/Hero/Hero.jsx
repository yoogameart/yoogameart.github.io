import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.name}>
        Yoo <span className={styles.accent}> Game Art</span>
      </h1>
      <p className={styles.tagline}>
        For creators, devs, and brands.
      </p>
    </section>
  );
}