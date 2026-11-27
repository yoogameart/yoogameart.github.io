import Card from '../Card/Card';
import styles from './CardGrid.module.css';
 
export default function CardGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>

        <Card
          title="Assets"
          subtitle="Ready-to-use game assets"
          href="/collection/"
          image="/archive/alien.webp"
        />

        <Card
          title="Notes"
          subtitle="Developer notes and articles"
          href="/notes/"
          image="/blog-images/post3.jpg"
        />

        <Card
          title="Showcase"
          subtitle="Watch project demos and art videos"
          href="/showcase/"
          image="/archive/platformer.webp"
        />

      </div>
    </section>
  );
}