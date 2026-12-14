import type { Metadata } from 'next';
import Image from 'next/image';
import PageShell from '@/components/page-shell';
import { story, founders, philosophy } from '@/components/content';
import styles from '@/components/studio-gallery.module.css';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'Our Story & Founders',
  description: 'Discover Movelle Studio in Makati. Explore our movement space, studio facilities and the founders behind our community.',
};

const facilities = [
  { src: '/studio/makeup-area.jpg', label: 'Makeup & vanity area', alt: 'Illuminated vanity mirror, grooming products and seating in the Movelle makeup area' },
  { src: '/studio/lockers.jpg', label: 'Lockers', alt: 'Numbered burgundy lockers with individual keys at Movelle Studio' },
  { src: '/studio/refreshment-bar.jpg', label: 'Refreshment bar', alt: 'Movelle refreshment bar with coffee machine, cups and bottled water' },
];

export default function About() {
  return (
    <PageShell>
      <section className="inner-hero">
        <div className="inner-hero-copy">
          <p className="eyebrow">OUR STORY</p>
          <h1>Move with intention.<br /><em>Live well.</em></h1>
          <p>{story[0]}</p>
        </div>
        <div className="inner-hero-image">
          <Image src="/studio/studio-story.jpg" alt="Reformers and Cadillac Pilates equipment inside Movelle Studio in Makati" fill sizes="(max-width: 760px) 100vw, 60vw" style={{ objectFit: 'cover', objectPosition: '60% 50%' }} />
          <span className="image-caption">MOVELLE STUDIO · MAKATI</span>
        </div>
      </section>
      <section className="story-copy section">
        {story.slice(1).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>
      <section className={`section ${styles.studioSection}`} id="studio">
        <div className={styles.studioHeading}>
          <p className="eyebrow">THE STUDIO</p>
          <h2>Space to move.<br /><em>Details to feel at home.</em></h2>
          <p>A welcoming space for your practice, with thoughtful details before and after class. Take a look around Movelle.</p>
        </div>
        <div className={styles.facilities}>
          {facilities.map(facility => (
            <figure className={styles.facility} key={facility.src}>
              <div className={styles.facilityPhoto}>
                <Image src={facility.src} alt={facility.alt} fill sizes="(max-width: 1000px) 42vw, 20vw" />
              </div>
              <figcaption>{facility.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
<section className="founders-section section"><p className="eyebrow">THE WOMEN BEHIND MOVELLE</p><h2>Our <em>founders.</em></h2><div className="founder-grid">{founders.map(f=><article key={f.name}><img className="founder-portrait" src={f.photo} alt={f.name} width={1706} height={2560} loading="lazy"/><h3>{f.name}</h3><p className="eyebrow">{f.role}</p><p>{f.bio}</p></article>)}</div></section><section className="founder-quote-section section" aria-label="The founders’ shared vision"><blockquote className="founder-quote"><span className="founder-quote-mark" aria-hidden="true">“</span><p>Three women with different perspectives, brought together by the same idea: <span>Move Well. Live Better.</span></p><span className="founder-quote-mark founder-quote-mark-closing" aria-hidden="true">”</span></blockquote></section><section className="section about-philosophy"><div className="about-philosophy-content"><p className="eyebrow">OUR PHILOSOPHY</p><h2>Move. Connect.<br/><em>Belong.</em></h2><img className="founders-group-photo" src="/founders/founders-group.jpeg" alt="Movelle co-founders together" width={2560} height={1706} loading="lazy"/>{philosophy.map(p=><p key={p}>{p}</p>)}</div></section>
    </PageShell>
  );
}
