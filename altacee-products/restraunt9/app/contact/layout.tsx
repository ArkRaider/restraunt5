import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Magnificent Tandoor | Get In Touch',
  description: 'Contact Magnificent Tandoor for reservations, catering, takeout, and delivery. Visit us at 123 Culinary Street or call (555) 123-4567. We\'re here to serve you!',
  keywords: ['contact Magnificent Tandoor', 'Indian restaurant contact', 'restaurant location', 'takeout delivery', 'catering inquiry'],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
