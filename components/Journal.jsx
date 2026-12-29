import Link from 'next/link';
import { articles, readingTime } from '../content/journal';

export function StoryGrid({ stories, heading: Heading = 'h3' }) {
  return <div className="story-grid">{stories.map(story => <Link className="story" key={story.slug} href={'/journal/' + story.slug}>
    <img src={'/media/' + story.image + '.webp'} alt="" loading="lazy"/>
    <div><small>{story.type} · {readingTime(story)} min read</small><Heading>{story.title}</Heading><p>{story.summary}</p><span>Read article →</span></div>
  </Link>)}</div>;
}

export default function Journal() {
  return <section id="journal" className="journal">
    <div className="sectionhead"><h2>The BKD kitchen journal</h2><Link className="textbtn" href="/journal">All articles →</Link></div>
    <StoryGrid stories={articles.slice(0, 3)}/>
  </section>;
}
