'use client';

import Link from 'next/link';
import { useState } from 'react';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  dietary?: ('vegan' | 'vegetarian' | 'gluten-free' | 'spicy')[];
  popular?: boolean;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    title: 'Appetizers',
    items: [
      {
        name: 'Samosa (2 pcs)',
        description: 'Crispy pastry filled with spiced potatoes and peas',
        price: '$6.99',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800',
        dietary: ['vegetarian'],
        popular: true,
      },
      {
        name: 'Vegetable Pakora',
        description: 'Mixed vegetables in chickpea batter, deep-fried to golden perfection',
        price: '$7.99',
        image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=800',
        dietary: ['vegan', 'gluten-free'],
      },
      {
        name: 'Chicken Tikka',
        description: 'Tender chicken pieces marinated in yogurt and spices, grilled in tandoor',
        price: '$10.99',
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800',
        dietary: ['gluten-free'],
        popular: true,
      },
      {
        name: 'Paneer Tikka',
        description: 'Cottage cheese cubes marinated with spices and grilled',
        price: '$9.99',
        image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=800',
        dietary: ['vegetarian', 'gluten-free'],
      },
      {
        name: 'Onion Bhaji',
        description: 'Sliced onions mixed with spices and chickpea flour, deep-fried',
        price: '$6.99',
        image: 'https://images.unsplash.com/photo-1641367223211-1de950a98c18?q=80&w=800',
        dietary: ['vegan'],
      },
    ],
  },
  {
    title: 'Tandoor Specialties',
    items: [
      {
        name: 'Tandoori Chicken (Half/Full)',
        description: 'Classic marinated chicken with bone, cooked in traditional clay oven',
        price: '$14.99 / $24.99',
        image: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?q=80&w=800',
        dietary: ['gluten-free'],
        popular: true,
      },
      {
        name: 'Chicken Seekh Kabab',
        description: 'Minced chicken mixed with herbs and spices, skewered and grilled',
        price: '$13.99',
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800',
        dietary: ['gluten-free', 'spicy'],
      },
      {
        name: 'Lamb Chops',
        description: 'Tender lamb chops marinated in aromatic spices and grilled',
        price: '$22.99',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800',
        dietary: ['gluten-free'],
      },
      {
        name: 'Fish Tikka',
        description: 'Fresh fish marinated in tandoori spices and grilled',
        price: '$16.99',
        image: 'https://images.unsplash.com/photo-1580959375944-0b9ee0d0ec20?q=80&w=800',
        dietary: ['gluten-free'],
      },
      {
        name: 'Mixed Grill Platter',
        description: 'Assortment of tandoori chicken, seekh kabab, tikka, and lamb chops',
        price: '$26.99',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800',
        popular: true,
      },
    ],
  },
  {
    title: 'Chicken Curries',
    items: [
      {
        name: 'Butter Chicken',
        description: 'Tender chicken in rich, creamy tomato sauce with butter and spices',
        price: '$15.99',
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800',
        popular: true,
      },
      {
        name: 'Chicken Tikka Masala',
        description: 'Grilled chicken tikka in spiced tomato and cream sauce',
        price: '$15.99',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800',
        popular: true,
      },
      {
        name: 'Chicken Korma',
        description: 'Mild curry with chicken in creamy cashew and almond sauce',
        price: '$14.99',
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800',
      },
      {
        name: 'Chicken Vindaloo',
        description: 'Spicy chicken curry with potatoes in tangy vinegar-based sauce',
        price: '$14.99',
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800',
        dietary: ['spicy'],
      },
      {
        name: 'Chicken Saag',
        description: 'Chicken cooked with fresh spinach and aromatic spices',
        price: '$14.99',
        image: 'https://images.unsplash.com/photo-1645177628172-a94c30a5f3a9?q=80&w=800',
        dietary: ['gluten-free'],
      },
    ],
  },
  {
    title: 'Lamb & Goat Curries',
    items: [
      {
        name: 'Lamb Rogan Josh',
        description: 'Tender lamb in rich aromatic sauce with Kashmiri spices',
        price: '$17.99',
        image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=800',
        popular: true,
      },
      {
        name: 'Goat Curry',
        description: 'Bone-in goat meat in traditional Indian curry',
        price: '$16.99',
        image: 'https://images.unsplash.com/photo-1627662168714-5d8b8f551489?q=80&w=800',
        dietary: ['gluten-free'],
      },
      {
        name: 'Lamb Vindaloo',
        description: 'Spicy lamb curry with potatoes in tangy sauce',
        price: '$17.99',
        image: 'https://images.unsplash.com/photo-1603360946369-dc9bb56dff83?q=80&w=800',
        dietary: ['spicy'],
      },
      {
        name: 'Lamb Korma',
        description: 'Mild lamb curry in creamy nut-based sauce',
        price: '$17.99',
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=800',
      },
    ],
  },
  {
    title: 'Vegetarian Dishes',
    items: [
      {
        name: 'Palak Paneer',
        description: 'Cottage cheese cubes in creamy spinach sauce',
        price: '$12.99',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800',
        dietary: ['vegetarian', 'gluten-free'],
        popular: true,
      },
      {
        name: 'Chana Masala',
        description: 'Chickpeas in tangy tomato-based sauce with aromatic spices',
        price: '$11.99',
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800',
        dietary: ['vegan', 'gluten-free'],
      },
      {
        name: 'Dal Makhani',
        description: 'Black lentils and kidney beans in rich, creamy tomato sauce',
        price: '$11.99',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800',
        dietary: ['vegetarian'],
        popular: true,
      },
      {
        name: 'Baingan Bharta',
        description: 'Roasted eggplant mashed and cooked with onions, tomatoes, and spices',
        price: '$12.99',
        image: 'https://images.unsplash.com/photo-1589301773859-34a6c3e3d55e?q=80&w=800',
        dietary: ['vegan', 'gluten-free'],
      },
      {
        name: 'Paneer Tikka Masala',
        description: 'Grilled cottage cheese in spiced tomato cream sauce',
        price: '$13.99',
        image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=800',
        dietary: ['vegetarian'],
      },
      {
        name: 'Mixed Vegetable Curry',
        description: 'Seasonal vegetables in aromatic curry sauce',
        price: '$11.99',
        image: 'https://images.unsplash.com/photo-1572449041149-f29c3f3c05c1?q=80&w=800',
        dietary: ['vegan', 'gluten-free'],
      },
    ],
  },
  {
    title: 'Biryani & Rice',
    items: [
      {
        name: 'Chicken Biryani',
        description: 'Fragrant basmati rice layered with spiced chicken, herbs, and saffron',
        price: '$14.99',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800',
        popular: true,
      },
      {
        name: 'Lamb Biryani',
        description: 'Aromatic rice with tender lamb, traditional spices, and herbs',
        price: '$16.99',
        image: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?q=80&w=800',
      },
      {
        name: 'Vegetable Biryani',
        description: 'Basmati rice with mixed vegetables and aromatic spices',
        price: '$12.99',
        image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=800',
        dietary: ['vegetarian'],
      },
      {
        name: 'Steamed Basmati Rice',
        description: 'Plain basmati rice, perfectly steamed',
        price: '$3.99',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800',
        dietary: ['vegan', 'gluten-free'],
      },
      {
        name: 'Jeera Rice',
        description: 'Basmati rice tempered with cumin seeds',
        price: '$5.99',
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=800',
        dietary: ['vegan', 'gluten-free'],
      },
    ],
  },
  {
    title: 'Breads',
    items: [
      {
        name: 'Naan',
        description: 'Traditional leavened bread baked in tandoor',
        price: '$2.99',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800',
        dietary: ['vegetarian'],
        popular: true,
      },
      {
        name: 'Garlic Naan',
        description: 'Naan topped with fresh garlic and cilantro',
        price: '$3.99',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800',
        dietary: ['vegetarian'],
        popular: true,
      },
      {
        name: 'Butter Naan',
        description: 'Naan brushed with melted butter',
        price: '$3.49',
        image: 'https://images.unsplash.com/photo-1619323712997-0e5e8ac8e5c0?q=80&w=800',
        dietary: ['vegetarian'],
      },
      {
        name: 'Cheese Naan',
        description: 'Naan stuffed with mozzarella cheese',
        price: '$4.99',
        image: 'https://images.unsplash.com/photo-1617181601562-de2c1b21c5e5?q=80&w=800',
        dietary: ['vegetarian'],
      },
      {
        name: 'Roti (Whole Wheat)',
        description: 'Traditional whole wheat flatbread',
        price: '$2.49',
        image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=800',
        dietary: ['vegan'],
      },
      {
        name: 'Paratha',
        description: 'Layered whole wheat flatbread',
        price: '$3.49',
        image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800',
        dietary: ['vegetarian'],
      },
    ],
  },
  {
    title: 'Desserts',
    items: [
      {
        name: 'Gulab Jamun',
        description: 'Sweet milk dumplings in rose-flavored syrup',
        price: '$5.99',
        image: 'https://images.unsplash.com/photo-1589301760014-461d7b4b3b97?q=80&w=800',
        dietary: ['vegetarian'],
        popular: true,
      },
      {
        name: 'Rasmalai',
        description: 'Cottage cheese dumplings in sweetened milk with cardamom',
        price: '$6.99',
        image: 'https://images.unsplash.com/photo-1658501815522-84b0e394c6e5?q=80&w=800',
        dietary: ['vegetarian'],
      },
      {
        name: 'Kheer',
        description: 'Traditional rice pudding with cardamom and nuts',
        price: '$5.99',
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800',
        dietary: ['vegetarian', 'gluten-free'],
      },
      {
        name: 'Mango Kulfi',
        description: 'Indian-style mango ice cream',
        price: '$5.99',
        image: 'https://images.unsplash.com/photo-1633933358116-a27b902fad35?q=80&w=800',
        dietary: ['vegetarian', 'gluten-free'],
      },
    ],
  },
  {
    title: 'Beverages',
    items: [
      {
        name: 'Mango Lassi',
        description: 'Sweet yogurt drink blended with mango',
        price: '$4.99',
        image: 'https://images.unsplash.com/photo-1589378670032-11f94aa77967?q=80&w=800',
        dietary: ['vegetarian', 'gluten-free'],
        popular: true,
      },
      {
        name: 'Sweet/Salt Lassi',
        description: 'Traditional yogurt drink, sweet or salted',
        price: '$3.99',
        image: 'https://images.unsplash.com/photo-1623253388701-c33afad6f616?q=80&w=800',
        dietary: ['vegetarian', 'gluten-free'],
      },
      {
        name: 'Masala Chai',
        description: 'Spiced Indian tea with milk',
        price: '$2.99',
        image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=800',
        dietary: ['vegetarian'],
      },
      {
        name: 'Soft Drinks',
        description: 'Coke, Sprite, Fanta, Diet Coke',
        price: '$2.49',
        image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=800',
        dietary: ['vegan'],
      },
      {
        name: 'Bottled Water',
        description: 'Still or sparkling',
        price: '$1.99',
        image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=800',
        dietary: ['vegan'],
      },
    ],
  },
];

const DietaryIcon = ({ type }: { type: string }) => {
  const icons = {
    vegan: {
      label: 'Vegan',
      color: 'bg-green-100 text-green-700',
      icon: 'V',
    },
    vegetarian: {
      label: 'Vegetarian',
      color: 'bg-emerald-100 text-emerald-700',
      icon: '🌱',
    },
    'gluten-free': {
      label: 'Gluten-Free',
      color: 'bg-blue-100 text-blue-700',
      icon: 'GF',
    },
    spicy: {
      label: 'Spicy',
      color: 'bg-red-100 text-red-700',
      icon: '🌶️',
    },
  };

  const config = icons[type as keyof typeof icons];

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config.color}`}
      title={config.label}
    >
      {config.icon}
    </span>
  );
};

export default function MenuPage() {
  // State for likes - storing which items are liked by dish name
  const [likedItems, setLikedItems] = useState<Set<string>>(new Set());
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});

  const toggleLike = (itemName: string) => {
    const newLikedItems = new Set(likedItems);
    const newLikeCounts = { ...likeCounts };

    if (newLikedItems.has(itemName)) {
      newLikedItems.delete(itemName);
      newLikeCounts[itemName] = (newLikeCounts[itemName] || 0) - 1;
    } else {
      newLikedItems.add(itemName);
      newLikeCounts[itemName] = (newLikeCounts[itemName] || 0) + 1;
    }

    setLikedItems(newLikedItems);
    setLikeCounts(newLikeCounts);
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-br from-amber-800 via-orange-700 to-red-800 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070')",
            }}
          ></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-amber-950/40 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Our Menu
          </h1>
          <p className="text-xl text-amber-50 max-w-3xl mx-auto mb-8">
            Discover the authentic flavors of India through our carefully curated selection
            of traditional dishes, prepared with the finest ingredients and age-old recipes.
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white flex items-center gap-2">
              <span className="text-lg">🌱</span> Vegetarian Options
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white flex items-center gap-2">
              <span className="text-lg">V</span> Vegan Options
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white flex items-center gap-2">
              <span className="text-lg">GF</span> Gluten-Free Options
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white flex items-center gap-2">
              <span className="text-lg">🌶️</span> Spicy Options
            </div>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-16 bg-gradient-to-br from-amber-50/50 via-orange-50/30 to-stone-50 relative overflow-hidden">
        {/* Blurred Menu Background Image */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div
            className="absolute inset-0 bg-cover bg-center blur-sm"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070')",
            }}
          />
        </div>

        {/* Menu Border Pattern */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Ornate top border */}
          <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-amber-600/20 to-transparent">
            <div className="absolute inset-0 bg-repeat-x opacity-40" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,16 Q25,0 50,16 T100,16' stroke='%23d97706' fill='none' stroke-width='2'/%3E%3C/svg%3E")`,
            }}></div>
          </div>

          {/* Ornate bottom border */}
          <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-amber-600/20 to-transparent">
            <div className="absolute inset-0 bg-repeat-x opacity-40" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,16 Q25,32 50,16 T100,16' stroke='%23d97706' fill='none' stroke-width='2'/%3E%3C/svg%3E")`,
            }}></div>
          </div>

          {/* Side borders */}
          <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-amber-600/15 to-transparent"></div>
          <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-amber-600/15 to-transparent"></div>
        </div>

        {/* Decorative Corner Flourishes */}
        <div className="absolute top-4 left-4 w-24 h-24 border-t-4 border-l-4 border-amber-500/40 rounded-tl-3xl">
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-amber-500/60 rounded-full"></div>
        </div>
        <div className="absolute top-4 right-4 w-24 h-24 border-t-4 border-r-4 border-amber-500/40 rounded-tr-3xl">
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-amber-500/60 rounded-full"></div>
        </div>
        <div className="absolute bottom-4 left-4 w-24 h-24 border-b-4 border-l-4 border-amber-500/40 rounded-bl-3xl">
          <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-amber-500/60 rounded-full"></div>
        </div>
        <div className="absolute bottom-4 right-4 w-24 h-24 border-b-4 border-r-4 border-amber-500/40 rounded-br-3xl">
          <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-amber-500/60 rounded-full"></div>
        </div>

        {/* Subtle divider lines between sections */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="h-full w-full" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 300px, #d97706 300px, #d97706 302px)',
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {menuData.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 p-1 rounded-xl mb-8">
                <div className="bg-white px-6 py-4 rounded-lg">
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    {category.title}
                  </h2>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="bg-gradient-to-br from-white to-amber-50/30 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group relative"
                  >
                    {item.popular && (
                      <div className="absolute top-4 right-4 z-10">
                        <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                          ⭐ Popular
                        </span>
                      </div>
                    )}
                    <div className="flex">
                      {/* Image - 33.33% width */}
                      <div className="w-1/3 relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-amber-500/20"></div>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      {/* Content - 66.67% width */}
                      <div className="w-2/3 p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="text-xl font-bold text-stone-900 pr-2 leading-tight">{item.name}</h3>
                            <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent whitespace-nowrap">
                              {item.price}
                            </span>
                          </div>
                          <p className="text-stone-600 text-sm leading-relaxed mb-3">{item.description}</p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex flex-wrap gap-1">
                            {item.dietary && item.dietary.map((diet, dietIndex) => (
                              <DietaryIcon key={dietIndex} type={diet} />
                            ))}
                          </div>
                          {/* Interactive Like Button */}
                          <button
                            onClick={() => toggleLike(item.name)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 transform hover:scale-110 ${
                              likedItems.has(item.name)
                                ? 'bg-red-100 text-red-600 shadow-md'
                                : 'bg-stone-100 text-stone-600 hover:bg-red-50'
                            }`}
                            aria-label={`Like ${item.name}`}
                          >
                            <svg
                              className={`w-5 h-5 transition-all duration-300 ${
                                likedItems.has(item.name) ? 'fill-current scale-110' : 'stroke-current'
                              }`}
                              viewBox="0 0 24 24"
                              fill={likedItems.has(item.name) ? 'currentColor' : 'none'}
                              stroke="currentColor"
                              strokeWidth={likedItems.has(item.name) ? 0 : 2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                              />
                            </svg>
                            <span className="text-sm font-semibold">
                              {likeCounts[item.name] || 0}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-amber-900 via-orange-800 to-rose-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-amber-50 mb-6">
            Ready to Experience the Flavors?
          </h2>
          <p className="text-xl text-amber-200 mb-8 max-w-2xl mx-auto">
            Book your table now or order online for delivery and takeout
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/reservation"
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Reserve a Table
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 backdrop-blur-sm border-2 border-amber-400 hover:bg-amber-400 text-amber-50 px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Order Online
            </Link>
          </div>
        </div>
      </section>

      {/* Special Note */}
      <section className="py-12 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-stone-700 mb-2">
            <strong>Please note:</strong> Menu items and prices are subject to change. We can accommodate
            most dietary restrictions and spice preferences.
          </p>
          <p className="text-stone-600">
            Please inform your server of any allergies or dietary requirements when ordering.
          </p>
        </div>
      </section>
    </div>
  );
}
