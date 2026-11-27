import ArchiveHeader from '../components/ArchiveHeader';
import { Collection, Notes, Showcase } from '../components/ArchiveSections';
import Footer from '../components/Footer/Footer';
import Hero from '../components/Hero/Hero';
import CardGrid from '../components/CardGrid/CardGrid';
import PageMeta from '../components/PageMeta';

export default function Home() {
  return <>
    <PageMeta title="Yoo Game Art | Game Assets, Templates & Developer Notes"
      description="Explore Kasun Miuranga’s archive of 2D sprites, low-poly 3D models, sound effects, Godot and GDevelop templates, and articles on making indie games." />
    <ArchiveHeader />
    <main id="top">
      <div className="wrap heroScreen"><Hero /><CardGrid /></div>
      <div className="wrap lower">
        <Collection preview />
        <Notes preview />
        <Showcase preview />
      </div>
    </main>
    <Footer />
  </>;
}
