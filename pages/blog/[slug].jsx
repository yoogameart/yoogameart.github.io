import ThemeToggle from '../../components/ThemeToggle';
import PageMeta from '../../components/PageMeta';
import { blogPosts } from '../../content/blog-data';

export function getStaticPaths() {
  return { paths: blogPosts.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  const meta = blogPosts.find(post => post.slug === params.slug);
  const { default: Post } = await import(`../../content/posts/post${String(meta.id).padStart(2, '0')}.jsx`);
  const { renderToStaticMarkup } = await import('react-dom/server');
  return { props: { post: meta, html: renderToStaticMarkup(<Post meta={meta} />) } };
}

export default function Article({ post, html }) {
  return <main className="reading"><PageMeta title={post.title + " | Yoo Game Art"} description={post.description} post={post} />
    <div className="readingBar"><a className="return" href="/notes/">← Back to the developer notes</a><ThemeToggle /></div>
    <article dangerouslySetInnerHTML={{ __html: html }} />
    <a className="return" href="/notes/">← Browse all notes</a>
  </main>;
}
