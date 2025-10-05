import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Menu | Magnificent Tandoor | Authentic Indian Cuisine',
  description: 'Explore our extensive menu featuring traditional Indian dishes, tandoor specialties, aromatic curries, biryani, vegetarian options, and delicious desserts. View prices and dietary information.',
  keywords: ['Indian menu', 'tandoor dishes', 'curry menu', 'vegetarian Indian food', 'biryani', 'naan bread'],
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
