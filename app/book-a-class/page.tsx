import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/page-shell';
import ArrowIcon from '@/components/arrow-icon';
import RezervWidget from '@/components/rezerv-widget';
import { rezervAccountUrl } from '@/components/rezerv-links';

export const metadata: Metadata = {
  title: 'Book a Class',
  description: 'Browse Movelle’s Pilates schedule, explore packages and book Reformer, Red Light Therapy, Couple or Private Pilates through Rezerv.',
  alternates: { canonical: '/book-a-class' },
  openGraph: {
    title: 'Book a Class | Movelle Studio',
    description: 'Find your next practice. Explore packages and reserve published Pilates sessions through Rezerv.',
    url: '/book-a-class',
    siteName: 'Movelle Studio',
    type: 'website',
  },
};

export default function Book() {
  return (
    <PageShell>
      <section className="schedule-intro section" style={{ paddingTop: 'clamp(24px, 4vw, 40px)', paddingBottom: 18 }}>
        <p className="eyebrow" style={{ marginBottom: 14 }}>BOOK A CLASS</p>
        <h1 style={{ fontSize: 'clamp(2.3rem, 5vw, 4.2rem)', lineHeight: 1.08 }}>Find your next <em>practice.</em></h1>
        <p style={{ marginTop: 14, fontSize: '.95rem', lineHeight: 1.6 }}>Choose a class and book through Rezerv.</p>
      </section>

      <section className="schedule-section" id="schedule" aria-label="Available classes" style={{ paddingBottom: 32 }}>
        <RezervWidget />
        <p style={{ marginTop: 14, fontSize: '.75rem', color: '#655d55' }}>Times shown in Philippine time (GMT+8).</p>
        <nav aria-label="Booking help" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 24px', marginTop: 14, fontSize: '.875rem', color: '#681F2A' }}>
          <Link href="/packages" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>View Packages</Link>
          <a href="https://movellestudio.rezerv.co/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>Manage My Bookings</a>
        </nav>
      </section>

      <section className="booking-support section" style={{ gridTemplateColumns: '1fr' }}>
        <article style={{ maxWidth: 720 }}>
          <p className="eyebrow">WE’RE HERE TO HELP</p>
          <h2>Not sure where <em>to start?</em></h2>
          <p>Tell us about your experience and what you are looking for. We can help you choose a practice and understand which package applies to your preferred class.</p>
          <a className="text-link" href="https://wa.me/639458062917" target="_blank" rel="noopener noreferrer">Ask our team <ArrowIcon /></a>
          <p>Already have a booking? Open Rezerv, select My Bookings and sign in with the account you used to reserve your session.</p>
          <a className="text-link" href={rezervAccountUrl} target="_blank" rel="noopener noreferrer">Open Rezerv <ArrowIcon /></a>
        </article>
      </section>

    </PageShell>
  );
}
