import styles from './About.module.css';

export default function About({id}) {
  return (
    <section className={styles.section} id={id}>
      <div className={styles.card}>
        <span className={styles.label}>About</span>
        <div className={styles.accentLine} />
        <p className={styles.text}>
          Yoo Game Art is a collection of services focused on game development,
          supporting brands, creators, and developers. It is a place to explore,
          build, and understand how games are made.
        </p>
      </div>
    </section>
  );
}