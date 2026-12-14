import ArrowIcon from '@/components/arrow-icon';
import Image from 'next/image';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { address, offerings } from '@/components/content';
import { getRezervClassLink } from '@/components/rezerv-links';

const classes = [
  {
    n: '01',
    title: 'Reformer Pilates',
    text: 'Small-group Reformer sessions focused on strength, control, mobility, and intentional movement.',
    tag: 'STRENGTH · CONTROL',
  },
  {
    n: '02',
    title: 'Cadillac Pilates',
    text: 'A more personalized Pilates experience using the Cadillac apparatus for supported, controlled movement.',
    tag: 'SUPPORT · CONTROL',
  },
  {
    n: '03',
    title: 'Red Light Therapy Pilates',
    text: 'Our signature Movelle experience pairs intentional Pilates movement with red light therapy. Red light therapy may support collagen production and skin health while complementing recovery and overall wellness, bringing movement and self-care together in one elevated session.',
    tag: 'THE MOVELLE SIGNATURE',
  },
  {
    n: '04',
    title: 'Pre & Postnatal Pilates',
    text: 'Thoughtful movement designed to support women through pregnancy and their return to movement after birth.',
    tag: 'THOUGHTFUL SUPPORT',
  },
  {
    n: '05',
    title: 'Pilates for Scoliosis',
    text: 'Individualized, movement-focused sessions with attention to alignment, control, and each client’s unique needs.',
    tag: 'PERSONAL ATTENTION',
  },
  {
    n: '06',
    title: 'Yoga',
    text: 'A space to slow down, breathe, stretch, strengthen, and reconnect.',
    tag: 'BALANCE · CONNECTION',
  },
];

const benefits = [
  {
    title: 'Strength & control',
    text: 'Practise purposeful movement with an emphasis on strength, stability and control.',
  },
  {
    title: 'Mobility & flexibility',
    text: 'Explore your range of movement through a considered combination of stretching and strengthening.',
  },
  {
    title: 'Balance & coordination',
    text: 'Develop a more connected practice through movements that challenge balance and coordination.',
  },
  {
    title: 'Body awareness',
    text: 'Make time to notice your breath, alignment and the way your body moves.',
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />

      <main id="main">
        <section className="hero" id="home">
          <Image
            src="/studio/reformers.jpg"
            alt="Movelle-branded Reformer with cream frame and taupe upholstery at the Makati studio"
            fill
            priority
            sizes="100vw"
            className="hero-image"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <h1>Move well.<br /><em>Live better.</em></h1>
            <p className="hero-description">
              A boutique Pilates studio in Makati, with thoughtful guidance
              and personal attention.
            </p>
            <a className="button" href="/classes">
              Explore classes <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="intro section" id="about">
          <div>
            <p className="eyebrow">WELCOME TO MOVELLE</p>
            <h2>Movement with <em>intention.</em></h2>
          </div>
          <div className="intro-copy">
            <p>
              Movelle is a boutique movement studio built around a more
              personal experience, with private, duet and small-group sessions.
              A space to move with intention, recharge, connect and belong.
            </p>
            <a className="text-link" href="/about">
              About Movelle <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="classes section" id="classes">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A PRACTICE FOR YOU</p>
              <h2>Find your <em>practice.</em></h2>
            </div>
            <p>
              Thoughtful movement.<br />
              A stronger connection to yourself.
            </p>
          </div>

          <div className="class-grid">
            {classes.map(c => (
              <article className="class-card" key={c.n}>
                <span className="class-number">{c.n}</span>
                <p className="eyebrow">{c.tag}</p>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <a
                  className="text-link"
                  href={getRezervClassLink(c.title) ?? 'mailto:hello@movelle.ph?subject=' + encodeURIComponent(c.title + ' enquiry')}
                  target={getRezervClassLink(c.title) ? '_blank' : undefined}
                  rel={getRezervClassLink(c.title) ? 'noopener noreferrer' : undefined}
                  aria-label={getRezervClassLink(c.title) ? `Book ${c.title} on Rezerv (opens in a new tab)` : `Enquire about ${c.title}`}
                >
                  {getRezervClassLink(c.title) ? 'Book a Class' : 'Enquire'} <ArrowIcon />
                </a>
              </article>
            ))}
          </div>

          <p className="draft-note">
            <a href="/classes">
              Explore {offerings.length - classes.length} more classes &amp; experiences →
            </a>
          </p>
        </section>

        <section className="pilates-benefits section" id="benefits">
          <div className="section-heading">
            <div>
              <p className="eyebrow">BENEFITS OF PILATES</p>
              <h2>
                Movement that supports<br />
                <em>everyday life.</em>
              </h2>
            </div>
            <p>
              A practice centred on how you move and how you feel.
            </p>
          </div>

                   <div className="benefit-grid">
            {benefits.map((benefit, index) => (
              <article key={benefit.title}>
                <span
                  className={`benefit-illustration benefit-illustration-${index}`}
                  aria-hidden="true"
                />
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="studio" id="studio">
          <div className="studio-photo">
            <Image
              src="/studio/studio-shelves.jpg"
              alt="Folded Movelle-branded towels on warmly lit studio shelves"
              fill
              sizes="(max-width: 760px) 100vw, 60vw"
              style={{ objectFit: 'cover', objectPosition: '50% 50%' }}
            />
          </div>
          <div className="studio-copy">
            <p className="eyebrow">THE STUDIO</p>
            <h2>Your space to <em>reset.</em></h2>
            <p>
              Warmth, light and room to breathe. A thoughtfully designed
              space for movement, connection and a welcome pause in your day.
            </p>
            <a className="text-link" href="/about">
              Get to know us <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="home-faq section" id="faq">
          <div>
            <p className="eyebrow">BEFORE YOUR VISIT</p>
            <h2>A little more<br /><em>to know.</em></h2>
            <p className="faq-intro">
              Frequently asked questions about finding your practice at Movelle.
            </p>
          </div>

          <div className="faq-list">
            <details>
              <summary>I’m new to Pilates. Where should I start?</summary>
              <div className="faq-answer">
                <p>
                  Start by telling us about your experience and what you are
                  looking for. Contact our team to discuss the class or session
                  that may suit you.
                </p>
                <a href="/book-a-class">Explore the booking schedule →</a>
              </div>
            </details>

            <details>
              <summary>
                What is the difference between Reformer, Cadillac and Mat Pilates?
              </summary>
              <div className="faq-answer">
                <p>
                  Reformer Pilates uses a moving carriage and spring resistance.
                  Cadillac Pilates uses a framed apparatus with springs and
                  attachments for supported movement. Mat Pilates is practised
                  on a mat, using body weight and sometimes small accessories.
                </p>
                <a href="/classes">Explore our classes →</a>
              </div>
            </details>

            <details>
              <summary>Do you offer private and duet sessions?</summary>
              <div className="faq-answer">
                <p>
                  Yes. Private Pilates offers one-on-one guidance, while duet
                  sessions are designed for two people. Private Pilates can be
                  booked through Rezerv. Enquire with our team about Duet sessions,
                  or explore Couple Pilates for a shared Reformer class.
                </p>
                <a href={getRezervClassLink('Private Pilates')} target="_blank" rel="noopener noreferrer">Book Private Pilates on Rezerv →</a>
                <a href={getRezervClassLink('Couple Pilates')} target="_blank" rel="noopener noreferrer">Explore Couple Pilates on Rezerv →</a>
              </div>
            </details>

            <details>
              <summary>How do I book a class?</summary>
              <div className="faq-answer">
                <p>
                  Explore our packages, then choose a published session in the
                  class schedule. Continue on Rezerv and sign in to review the
                  session and complete your booking. If your chosen session
                  requires credits, select an eligible package. Use the same
                  Rezerv account for your purchase and booking.
                </p>
                <a href="/packages">Explore packages →</a>
                <a href="/book-a-class#schedule">View the class schedule →</a>
              </div>
            </details>

            <details>
              <summary>Where is Movelle Studio?</summary>
              <div className="faq-answer">
                <p>You’ll find us at {address}.</p>
                <a href="/contact">View our location and directions →</a>
              </div>
            </details>
          </div>
        </section>

        <section className="booking section" id="booking">
          <p className="eyebrow">MAKE TIME FOR YOU</p>
          <h2>Begin your <em>practice.</em></h2>
          <a
            className="button light"
            href="/book-a-class#schedule"
          >
            Book a Class <ArrowIcon />
          </a>
          <p>Explore the schedule and find your next practice.</p>
        </section>
      </main>

      <Footer />
    </>
  );
}
