import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faYoutube } from '@fortawesome/free-brands-svg-icons';
import { useState } from 'react';
import { releases } from '../content/releases';
import { blogPosts } from '../content/blog-data';

const categories = ['All work', '2D art', '3D models', 'Templates', 'Sounds'];

const videos = [
  ['f-zS0Jjl3mQ', 'Bird Flyer (Godot)', 'Game template', '1:25', 'bird-flyer'],
  ['KJbbOoO0dmU', 'GDevelop 2D Platformer Starter Template', 'Game template', '1:05', 'platformer'],
  ['8Ond65_8dC4', 'Character sprite sheet design and animation', 'Time-lapse', '8:57', 'alien'],
  ['cL15mfBHHZo', '360° Shooter sprites', 'Sprite showcase', '3:20', 'shooter'],
  ['H_8VnszB938', 'Free Low Poly Trees Pack', 'Model showcase', '0:41', 'trees'],
  ['pSmNd1-3kOw', 'Free Low Poly Rocks Pack', 'Model showcase', '0:31', 'rocks'],
];

const platforms = { 'yoogameart.itch.io': 'itch.io', 'sketchfab.com': 'Sketchfab', 'pixabay.com': 'Pixabay' };

function Release({ entry }) {
  const [title, category, description, href, image, fabUrl] = entry;
  return <article className="coverCard">
    <a className="releaseLink" target="_blank" rel="noopener noreferrer" href={href}>
    <img loading="lazy" src={'/archive/' + image + '.webp'} alt="" />
    {image === 'tree-study' && <small className="previewCaption">Related artwork from the 3D forest pack</small>}
    <div className="cardBody"><small>{category} · {platforms[new URL(href).hostname]}</small>
      <h3>{title} <span aria-hidden="true">↗</span></h3><p>{description}</p></div>
    </a>
    {fabUrl && <a className="fabLink" target="_blank" rel="noopener noreferrer" href={fabUrl} aria-label={title + " on Fab"}>Also on Fab ↗</a>}
  </article>;
}

function ArticleCards({ posts }) {
  return <div className="mediaGrid articleGrid">
    {posts.map(post => (
      <a className="coverCard articleCard" target="_blank" rel="noopener noreferrer" key={post.slug} href={'/blog/' + post.slug + '/'}>
        <img src={'/blog-images/post' + post.id + '.jpg'} loading="lazy" alt="" />
        <div className="cardBody"><small>{post.categories.join(' / ')}</small><h3>{post.title}</h3></div>
      </a>
    ))}
  </div>;
}


function SectionHeading({ preview, title, section, total, unit, count = total }) {
  const Heading = preview ? 'h2' : 'h1';
  return <div className="sectionHead archiveHeading">
    <Heading>{title}</Heading>
    {preview
      ? <a className="browseLink" href={'/' + section + '/'}>View all {total} {unit} <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></a>
      : <small aria-live="polite">{count} {count === 1 ? unit.slice(0, -1) : unit}</small>}
  </div>;
}

export function Collection({ preview = false }) {
  const [category, setCategory] = useState('All work');
  const items = preview ? releases.slice(0, 3) : releases.filter(entry => category === 'All work' || entry[1] === category);
  return <section id="collection">
    <SectionHeading preview={preview} title="The collection" section="collection" total={releases.length} count={items.length} unit="resources" />
    {!preview && <div className="filters" aria-label="Filter resources">{categories.map(item =>
      <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>
    )}</div>}
    <div className="cards">{items.map(entry => <Release key={entry[3]} entry={entry} />)}</div>
  </section>;
}

export function Notes({ preview = false }) {
  return <section id="notes">
    <SectionHeading preview={preview} title="Developer notes" section="notes" total={blogPosts.length} unit="articles" />
    <ArticleCards posts={preview ? blogPosts.slice(0, 4) : blogPosts} />
  </section>;
}

export function Showcase({ preview = false }) {
  const items = preview ? videos.slice(0, 3) : videos;
  return <section id="showcase">
    <div id="video"><SectionHeading preview={preview} title="Showcase" section="showcase" total={videos.length} unit="videos" /></div>
    <div className="mediaGrid filmGrid">
            {items.map(([id, title, kind, duration, image]) => (
              <a key={id} className="coverCard filmCard" href={'https://www.youtube.com/watch?v=' + id}
                target="_blank" rel="noopener noreferrer" aria-label={title + ' on YouTube (opens in a new tab)'}>
                <div className="filmPreview">
                  <img src={'/archive/' + image + '.webp'} loading="lazy" alt="" />
                  <span className="playMark" aria-hidden="true">&#9654;</span>
                  <span className="runtime">{duration}</span>
                </div>
                <div className="cardBody"><small>{kind}</small><h3>{title}</h3></div>
              </a>
            ))}
          </div>
    <div className="channelRow"><a className="channelButton" href="https://www.youtube.com/@YooGameArt" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faYoutube} aria-hidden="true" /> Yoo Game Art on YouTube
            </a></div>
  </section>;
}
