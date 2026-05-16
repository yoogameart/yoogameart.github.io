import Layout from '../components/Layout/Layout';
import Hero from '../components/Hero/Hero';
import CardGrid from '../components/CardGrid/CardGrid';
import About from '../components/About/About';
import Contact from '../components/Contact/Contact';
import styles from '../styles/Home.module.css';
import ServicesSection from '../components/ServicesSection/ServicesSection';
import AssetsSection from '../components/AssetsSection/AssetsSection';
import LearnSection from '../components/LearnSection/LearnSection';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <CardGrid />
      <ServicesSection />
      <AssetsSection />
      <LearnSection />
      <div className={styles.bottomRow}>
        <About id='about' />
        <Contact id='contact' />
      </div>
    </Layout>
  );
}
