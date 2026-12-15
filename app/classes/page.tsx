import type { Metadata } from 'next';

// Share the booking page so both routes always show the same content and widget.
export { default } from '../book-a-class/page';

export const metadata: Metadata = {
  title: 'Classes',
  description: 'Explore Movelle Studio Pilates classes and book through Rezerv.',
  alternates: { canonical: '/book-a-class' },
  openGraph: {
    title: 'Classes | Movelle Studio',
    description: 'Explore Movelle Studio Pilates classes and book through Rezerv.',
    url: '/classes',
    siteName: 'Movelle Studio',
    type: 'website',
  },
};
