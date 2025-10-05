import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reservations | Magnificent Tandoor | Book Your Table',
  description: 'Reserve your table at Magnificent Tandoor. Book online for a seamless dining experience. Available for lunch and dinner, parties, and special occasions.',
  keywords: ['book table', 'restaurant reservation', 'Indian restaurant booking', 'table reservation', 'dine in'],
};

export default function ReservationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
