import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, categoryPath } from '../utils/catalog';
import Icon from './Icon';
import audio from '../images/audio-studio.webp';
import gaming from '../images/gaming-banner.jpg';

const stories = [
    { category: 'Audio & Hi-Fi', title: <>Sound, der<br />unter die Haut geht.</>, action: 'Audio entdecken', slug: 'audio', image: audio },
    { category: 'Gaming', title: <>Bereit fürs<br />nächste Level?</>, action: 'Gaming entdecken', slug: 'gaming', image: gaming }
];

export default function HomePage() {
    const [current, setCurrent] = useState(0);
    const story = stories[current];
    return <div className="wrap home">
        <section className={'hero hero-' + story.slug} aria-label="Themen im Fokus">
            <img className="hero-art" src={story.image} alt="" />
            <div className="hero-content" aria-live="polite">
                <span className="hero-label"><span />{story.category}</span>
                <h1>{story.title}</h1>
                <Link className="btn hero-cta" to={categoryPath(story.slug)}>{story.action}<Icon name="arrow-right" /></Link>
            </div>
            <div className="slide-controls" aria-label="Thema wählen">
                {stories.map((item, index) => <button key={item.slug} aria-label={item.category + ' anzeigen'} aria-pressed={current === index} onClick={() => setCurrent(index)}><span /></button>)}
            </div>
        </section>
        <section className="worlds" aria-labelledby="worlds-title"><div className="section-head">
            <h2 id="worlds-title">Deine Technikwelt</h2><Link className="text-link" to="/produkte">Alle Produkte <Icon name="arrow-right" /></Link>
        </div>
        <div className="world-grid">{categories.map(c => <Link key={c.slug} className={'world world-' + c.slug} to={categoryPath(c.slug)}>
            <img src={c.image} alt="" /><span>{c.name}<Icon name="arrow-right" /></span>
        </Link>)}</div></section>
    </div>;
}
