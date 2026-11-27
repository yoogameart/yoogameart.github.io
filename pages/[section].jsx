import ArchiveHeader from '../components/ArchiveHeader';
import { Collection, Notes, Showcase } from '../components/ArchiveSections';
import Footer from '../components/Footer/Footer';
import PageMeta from '../components/PageMeta';

const sections = {
  collection: { Content: Collection, title: 'Game Asset Collection', description: 'Browse game sprites, low-poly models, templates and sounds from Yoo Game Art.' },
  notes: { Content: Notes, title: 'Developer Notes', description: 'Read the complete collection of Yoo Game Art articles on indie game development.' },
  showcase: { Content: Showcase, title: 'Showcase', description: 'Watch Yoo Game Art project demos, sprite animations and low-poly asset showcases.' },
};

export function getStaticPaths() {
  return { paths: Object.keys(sections).map(section => ({ params: { section } })), fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { section: params.section } };
}

export default function ArchivePage({ section }) {
  const { Content, title, description } = sections[section];
  return <>
    <PageMeta title={title + ' | Yoo Game Art'} description={description} path={'/' + section + '/'} />
    <ArchiveHeader active={section} />
    <main id="top" className="wrap archivePage"><Content /></main>
    <Footer />
  </>;
}
