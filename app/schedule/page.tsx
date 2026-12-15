import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/page-shell';
import RezervTimetableWidget from '@/components/rezerv-timetable-widget';

export const metadata: Metadata = {
  title: 'Schedule',
  description: 'View Movelle Studio’s live Pilates class and appointment timetable in Makati. Choose a session and book through Rezerv.',
  alternates: { canonical: '/schedule' },
};

export default function Schedule() {
  return (
    <PageShell>
      <section className="schedule-intro section" style={{ paddingTop: 'clamp(24px, 4vw, 40px)', paddingBottom: 18 }}>
        <p className="eyebrow" style={{ marginBottom: 14 }}>SCHEDULE</p>
        <h1 style={{ fontSize: 'clamp(2.3rem, 5vw, 4.2rem)', lineHeight: 1.08 }}>Find your next <em>practice.</em></h1>
        <p style={{ marginTop: 14, fontSize: '.95rem' }}>Choose a date and book your session through Rezerv.</p>
      </section>
      <section className="schedule-section" id="schedule" aria-label="Live class and appointment timetable" style={{ paddingBottom: 32 }}>
        <RezervTimetableWidget />
        <p style={{ marginTop: 14, fontSize: '.75rem', color: '#655d55' }}>Times shown in Philippine time (GMT+8).</p>
        <nav aria-label="Schedule help" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 24px', marginTop: 14, fontSize: '.875rem', color: '#681F2A' }}>
          <Link href="/packages" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>View Packages</Link>
          <a href="https://movellestudio.rezerv.co/timetable" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>Open schedule on Rezerv</a>
        </nav>
      </section>
    </PageShell>
  );
}
