# Magnificent Tandoor Restaurant Website

## Overview

A modern, fully responsive restaurant website for **Magnificent Tandoor**, an authentic Indian restaurant featuring family-friendly dining, traditional tandoor cuisine, and cozy ambiance.

## Features

### Pages

1. **Homepage** (`/`)
   - Full-screen hero section with restaurant tagline
   - Clear CTAs: Reserve Table, View Menu, Order Online
   - Restaurant story introduction
   - Featured signature dishes showcase
   - "Why Choose Us" features section
   - Customer testimonials (3 reviews with 5-star ratings)
   - Special promotional banner (Weekend 20% off appetizers)
   - Newsletter signup section

2. **Menu Page** (`/menu`)
   - Comprehensive categorized menu with 9 sections:
     - Appetizers
     - Tandoor Specialties
     - Chicken Curries
     - Lamb & Goat Curries
     - Vegetarian Dishes
     - Biryani & Rice
     - Breads
     - Desserts
     - Beverages
   - Each item includes: name, description, price
   - Dietary labels: Vegan (V), Vegetarian (🌱), Gluten-Free (GF), Spicy (🌶️)
   - Popular items highlighted with ⭐ badge
   - SEO-optimized with detailed meta descriptions

3. **About Us Page** (`/about`)
   - Founder story and restaurant history (founded 2005)
   - Mission and vision statements
   - Core values: Authenticity, Family Spirit, Excellence
   - Team profiles (3 chefs with roles and backgrounds)
   - Dining experience photo gallery
   - Community involvement and awards section
   - Call-to-action to reserve tables

4. **Reservations Page** (`/reservation`)
   - Interactive booking form with fields:
     - Name, Email, Phone (required)
     - Date and Time selection
     - Number of guests (1-10+)
     - Special occasion selector
     - Special requests/dietary requirements
   - Form validation and success confirmation
   - Opening hours display
   - Contact information sidebar
   - Important reservation policies
   - Alternative booking methods (phone, email, walk-in)

5. **Contact Page** (`/contact`)
   - Contact information cards (Phone, Email, Location)
   - Contact form with subject categories:
     - Reservation Inquiry
     - Catering Services
     - Feedback
     - Private Events
     - Careers
     - Other
   - Opening hours detailed breakdown
   - Service offerings list (Dine-In, Takeout, Delivery, Catering, Private Events)
   - Social media links (Facebook, Instagram, Twitter, Yelp)
   - Google Maps integration placeholder
   - Newsletter signup
   - Order online CTA section

### Components

#### Navigation (`app/components/Navigation.tsx`)
- Sticky header with restaurant logo
- Desktop navigation menu
- Mobile hamburger menu with smooth transitions
- "Reserve Table" CTA button
- Responsive design with Tailwind CSS

#### Footer (`app/components/Footer.tsx`)
- Restaurant information and tagline
- Quick links to all pages
- Contact details with icons
- Opening hours
- Social media links
- Copyright notice

#### Newsletter (`app/components/Newsletter.tsx`)
- Email subscription form
- Gradient background design
- Form validation
- Success/error states
- Client-side interactivity

## Design System

### Color Scheme (Warm, Family-Friendly)
- **Primary**: Amber/Orange tones (#D97706, #F59E0B, #FBBF24)
- **Secondary**: Stone/Brown tones (#78716C, #292524, #1C1917)
- **Accents**: Red for special offers (#DC2626)
- **Background**: Warm beige (#FEF3E2) and stone gray (#F5F5F4)
- **Text**: Dark stone (#292524) for readability

### Typography
- **Primary Font**: Geist Sans (from next/font/google)
- **Monospace**: Geist Mono for code/special elements
- Font hierarchy:
  - H1: 3-4rem (48-64px) bold
  - H2: 2.25-3rem (36-48px) bold
  - H3: 1.5-2rem (24-32px) bold
  - Body: 1rem-1.25rem (16-20px)

### UI Elements
- **Buttons**: Rounded-full with shadow effects
- **Cards**: Rounded-2xl with shadow-lg/xl
- **Icons**: Heroicons (SVG) for consistency
- **Hover Effects**: Scale, shadow, and color transitions
- **Forms**: Clean inputs with amber focus rings

## Technical Stack

- **Framework**: Next.js 15.5.4 with App Router
- **React**: 19.1.0 (Server Components by default)
- **TypeScript**: Full type safety
- **Styling**: Tailwind CSS v4
- **Build Tool**: Turbopack
- **Fonts**: Geist Sans & Geist Mono via next/font

## SEO Optimization

### Meta Tags
Each page includes:
- Custom title tags with keywords
- Descriptive meta descriptions (150-160 characters)
- Relevant keywords array
- OpenGraph tags for social sharing

### Image Alt Text
All images include descriptive alt text:
- "Magnificent Tandoor restaurant interior with traditional decor"
- "Tandoori chicken marinated with spices in clay oven"
- "Authentic butter chicken curry with creamy tomato sauce"

### Content Structure
- Semantic HTML5 elements
- Proper heading hierarchy (H1 → H2 → H3)
- Descriptive link text
- Structured data ready

## Responsive Design

### Breakpoints (Tailwind defaults)
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl, 2xl)

### Mobile-First Features
- Hamburger navigation menu
- Stacked layouts on small screens
- Touch-friendly button sizes (min 44px)
- Optimized image loading
- Responsive typography scaling

## Content Guidelines

### Restaurant Information
- **Name**: Magnificent Tandoor
- **Type**: Authentic Indian Restaurant
- **Vibe**: Family-friendly, cozy, traditional
- **Location**: 123 Culinary Street, Food District, Your City
- **Phone**: (555) 123-4567
- **Email**: info@magnificenttandoor.com
- **Reservation Email**: reservations@magnificenttandoor.com

### Hours
- Monday-Thursday: 11:00 AM - 10:00 PM
- Friday-Saturday: 11:00 AM - 11:00 PM
- Sunday: 12:00 PM - 9:00 PM

### Services
- Dine-In
- Takeout
- Delivery (5-mile radius)
- Catering
- Private Events

## Image Recommendations

### Homepage
- **Hero**: Restaurant interior or dining scene (1920x1080px)
- **Story Section**: Traditional Indian kitchen or chef at work (1200x800px)
- **Featured Dishes**: High-quality food photography (600x400px each)

### Menu Page
- Optional dish images for signature items
- Consider lifestyle shots showing dishes being served

### About Page
- **Founder/Team**: Professional headshots or candid kitchen photos
- **Interior**: 2-3 photos of dining area, bar, private dining
- **Ambiance**: Warm lighting, table settings, décor details

### Suggested Unsplash Keywords
- "indian restaurant interior"
- "tandoor oven cooking"
- "butter chicken curry"
- "biryani rice dish"
- "naan bread"
- "indian chef cooking"
- "restaurant ambiance"

## Development

### Run Development Server
```bash
npm run dev
```
Visit: http://localhost:3000

### Build for Production
```bash
npm run build
npm start
```

### Lint Code
```bash
npm run lint
```

## Deployment Checklist

### Before Launch
- [ ] Replace placeholder images with professional food photography
- [ ] Add actual Google Maps embed code in Contact page
- [ ] Update restaurant address, phone, email with real information
- [ ] Test all forms (reservation, contact, newsletter)
- [ ] Set up email integration for form submissions
- [ ] Configure analytics (Google Analytics 4)
- [ ] Test on multiple devices and browsers
- [ ] Optimize images (WebP format, lazy loading)
- [ ] Add real social media links
- [ ] Set up SSL certificate
- [ ] Configure domain DNS

### Third-Party Integrations
- **Reservation System**: OpenTable, Resy, or custom booking API
- **Online Ordering**: DoorDash, Uber Eats, or custom ordering system
- **Email Marketing**: Mailchimp, SendGrid for newsletter
- **Analytics**: Google Analytics, Hotjar for user behavior
- **Maps**: Google Maps Embed API

## Customization Guide

### Changing Colors
Edit `app/globals.css`:
```css
:root {
  --background: #fef3e2; /* Warm beige */
  --foreground: #292524; /* Dark stone */
}
```

Update Tailwind classes throughout components to match your brand colors.

### Adding Menu Items
Edit `app/menu/page.tsx`:
```typescript
const menuData: MenuCategory[] = [
  {
    title: 'Your Category',
    items: [
      {
        name: 'Dish Name',
        description: 'Detailed description',
        price: '$12.99',
        dietary: ['vegetarian', 'gluten-free'],
        popular: true,
      },
    ],
  },
];
```

### Modifying Restaurant Info
Update in multiple locations:
- `app/components/Footer.tsx` (contact details)
- `app/contact/page.tsx` (contact form, map)
- `app/reservation/page.tsx` (hours, phone)
- `app/layout.tsx` (SEO metadata)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari 14+, Chrome Android 90+)

## Performance Targets

- **Lighthouse Score**: 90+ across all metrics
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1
- **Largest Contentful Paint**: < 2.5s

## Accessibility (WCAG 2.1 AA)

- Semantic HTML structure
- Keyboard navigation support
- ARIA labels for icons and interactive elements
- Color contrast ratios meet AA standards
- Form labels and error messages
- Alt text for all images
- Focus indicators on interactive elements

## Future Enhancements

### Phase 2 Features
- [ ] Online ordering integration with cart
- [ ] User accounts and order history
- [ ] Real-time table availability
- [ ] Loyalty program signup
- [ ] Photo gallery with customer submissions
- [ ] Blog for recipes and restaurant news
- [ ] Multi-language support (Hindi, English)
- [ ] Gift card purchases
- [ ] Dietary filter on menu

### Phase 3 Features
- [ ] Mobile app (React Native)
- [ ] Live chat support
- [ ] Virtual tour of restaurant
- [ ] Cooking classes booking
- [ ] Chef's table reservations
- [ ] Wine pairing suggestions
- [ ] Nutritional information per dish

## Support & Maintenance

### Regular Updates
- Menu items and prices (quarterly)
- Special promotions and seasonal offers
- Event announcements
- Blog posts (if implemented)
- Customer testimonials

### Security
- Keep Next.js and dependencies updated
- Regular security audits
- SSL certificate renewal
- Form spam protection (reCAPTCHA)
- Database backups (if using backend)

## Credits

- **Design & Development**: Built with Next.js 15 and Tailwind CSS v4
- **Icons**: Heroicons
- **Fonts**: Geist Sans & Geist Mono (Vercel)
- **Images**: Unsplash (placeholder - replace with professional photography)

## License

Proprietary - © 2025 Magnificent Tandoor. All rights reserved.

---

**For technical support or customization requests, contact your web development team.**
