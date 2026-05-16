import Card from '../Card/Card';
import styles from './CardGrid.module.css';
 
export default function CardGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>

        <Card
          title="Services"
          subtitle="From idea to playable experience"
          href="https://services.yoogameart.com"
          image="/images/services.png"
        />

        <Card
          title="Assets"
          subtitle="Ready-to-use game assets"
          href="https://assets.yoogameart.com"
          image="/images/assets.png"
        />

        <Card
          title="Learn"
          subtitle="Resources and tutorials"
          href="https://learn.yoogameart.com"
          image="/images/learn.png"
        />

      </div>
    </section>
  );
}