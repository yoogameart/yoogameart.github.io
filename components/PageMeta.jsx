import Head from 'next/head';

const origin = 'https://yoogameart.github.io';

export default function PageMeta({ title, description, post, path = '/' }) {
  const url = post ? origin + '/blog/' + post.slug + '/' : origin + path;
  const image = origin + (post ? '/blog-images/post' + post.id + '.jpg' : '/archive/platformer.webp');
  const author = { '@type': 'Person', name: 'Kasun Miuranga', url: 'https://kasunmiu.github.io/' };
  const schema = {
    '@context': 'https://schema.org',
    '@type': post ? 'BlogPosting' : path === '/' ? 'WebSite' : 'CollectionPage',
    url, description, image, inLanguage: 'en', author,
    ...(post ? { headline: post.title, datePublished: post.published, mainEntityOfPage: url }
      : { name: path === '/' ? 'Yoo Game Art' : title }),
  };
  return <Head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={url} />
    <meta property="og:site_name" content="Yoo Game Art" />
    <meta property="og:type" content={post ? 'article' : 'website'} />
    <meta property="og:url" content={url} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={image} />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
  </Head>;
}
