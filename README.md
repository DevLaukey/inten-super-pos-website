# Inten Super POS - Marketing Website

A modern, professional marketing website for Inten Super POS - a point-of-sale system designed for Kenyan SMEs and retail businesses.

## Features

- **Modern Design**: Clean, professional UI with the brand color palette
- **Fully Responsive**: Mobile-first design that works on all devices
- **SEO Optimized**: Meta tags, semantic HTML, and fast loading times
- **Interactive Components**:
  - Sticky navigation with mobile menu
  - WhatsApp floating button
  - Demo request modal (auto-shows after 30s)
  - Testimonials carousel
  - Contact form with validation

## Pages

1. **Homepage** - Hero section, key features, stats, trusted partners
2. **Features** - Detailed feature grid with benefits and integrations
3. **Pricing** - Three-tier pricing table with FAQ section
4. **About** - Company story, mission, vision, values, and partnerships
5. **Testimonials** - Customer success stories with interactive carousel
6. **Contact** - Contact form, business information, and map placeholder
7. **Blog** - Article listings with categories and newsletter signup

## Color Palette

- Primary Dark: `#191E29`
- Secondary Dark: `#132D46`
- Accent/CTA: `#01C38D`
- Neutral: `#696E79`
- White: `#FFFFFF`

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **TypeScript**: For type safety
- **Analytics**: Google Analytics & Facebook Pixel integration

## Getting Started

### Prerequisites

- Node.js 20+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Configuration

### Analytics Setup

Update the tracking IDs in `app/components/Analytics.tsx`:

```typescript
const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'; // Your Google Analytics ID
const FB_PIXEL_ID = 'XXXXXXXXXX'; // Your Facebook Pixel ID
```

### WhatsApp Number

Update the WhatsApp number in:
- `app/components/WhatsAppButton.tsx`
- Contact page links

Replace `254700000000` with your actual WhatsApp business number.

### Contact Information

Update contact details in:
- `app/components/Footer.tsx`
- `app/contact/page.tsx`

### Google Maps

To add a real map to the contact page:
1. Get a Google Maps embed code from [Google Maps](https://www.google.com/maps)
2. Replace the placeholder in `app/contact/page.tsx` with an iframe embed

## Customization

### Colors

Colors are defined in `app/globals.css` using CSS variables. Update the root variables to change the color scheme:

```css
:root {
  --primary-dark: #191E29;
  --secondary-dark: #132D46;
  --accent: #01C38D;
  --neutral: #696E79;
  --white: #FFFFFF;
}
```

### Content

- Homepage content: `app/page.tsx`
- Feature descriptions: `app/features/page.tsx`
- Pricing plans: `app/pricing/page.tsx`
- Testimonials: `app/testimonials/page.tsx`
- Blog posts: `app/blog/page.tsx`

## Deployment

This is a Next.js application and can be deployed to:

- **Vercel** (Recommended): Connect your GitHub repository
- **Netlify**: Use the Next.js build plugin
- **Custom Server**: Build and run with Node.js

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Performance Optimization

The site is optimized for performance with:
- Server-side rendering for better SEO
- Optimized images (when using Next.js Image component)
- CSS is scoped and tree-shaken by Tailwind
- Client components only where needed
- Lazy loading of modal and interactive components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Add actual blog CMS integration (Contentful, Sanity, etc.)
- [ ] Implement form submission backend
- [ ] Add live chat integration
- [ ] Create admin dashboard
- [ ] Add multi-language support (English/Swahili)
- [ ] Integrate real customer testimonials API
- [ ] Add animation library (Framer Motion)
- [ ] Implement A/B testing

## License

Proprietary - All rights reserved by Inten Super POS

## Support

For questions or issues, contact:
- Email: info@intensuperpos.com
- Phone: +254 700 000 000
