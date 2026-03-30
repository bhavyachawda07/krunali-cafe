# GreenLeaf Cafe - Natural Plants Cafe Website

A modern, fully responsive cafe website frontend built with React (functional components) and vanilla CSS.

## 🌿 Theme & Design
- **Aesthetic**: Natural Plants Cafe with lots of greenery, soft earthy tones, warm lighting, and a cozy eco-friendly vibe
- **Target**: Instagram-worthy, calm, and aesthetic UI suitable for real clients and portfolio projects

## 🎨 Color Palette
- **Primary**: #2e7d32 (green)
- **Secondary**: #a5d6a7 (light green)
- **Background**: #f1f8f4 (very light green/cream)
- **Accent**: #8d6e63 (coffee brown)
- **Text**: #263238 (dark grey)

## 📝 Typography
- Font Family: Poppins (via Google Fonts)
- Bold, elegant spacing for headings
- Minimal and readable body text

## 📂 Project Structure

```
/src
  /app
    /components
      - Navbar.tsx          # Sticky navbar with mobile hamburger menu
      - Hero.tsx            # Fullscreen hero with image slider
      - About.tsx           # Split layout with eco-friendly content
      - Menu.tsx            # Menu with category filters
      - Gallery.tsx         # Masonry grid with lightbox modal
      - Reservation.tsx     # Booking form
      - Testimonials.tsx    # Customer reviews
      - Contact.tsx         # Contact form and details
      - Footer.tsx          # Social links and site info
    /styles
      - Navbar.css
      - Hero.css
      - About.css
      - Menu.css
      - Gallery.css
      - Reservation.css
      - Testimonials.css
      - Contact.css
      - Footer.css
      - animations.css      # Reusable animation utilities
    /hooks
      - useScrollReveal.ts  # Scroll animation hook
    App.tsx
  /styles
    - cafe.css             # Global styles, variables, utilities
    - fonts.css            # Font imports
    - index.css            # Main CSS entry point
```

## ✨ Features

### 1. Navigation
- Sticky navbar with shadow on scroll
- Smooth scroll to sections
- Responsive mobile hamburger menu
- Active state indicators

### 2. Hero Section
- Fullscreen image slider (auto-rotating every 5 seconds)
- Dark gradient overlay for readability
- Call-to-action buttons (View Menu, Book Table)
- Slide indicators

### 3. About Section
- Split layout with image and text
- Hover effects on image
- Three highlight cards:
  - Organic Ingredients
  - Freshly Brewed Coffee
  - Calm Green Ambiance

### 4. Menu Section
- Category filter buttons (All, Coffee, Snacks, Desserts)
- Grid layout with responsive cards
- Each item includes:
  - Image with hover zoom
  - Name and price
  - Category badge
  - "Add to Cart" button

### 5. Gallery Section
- Masonry/grid layout with varying heights
- Hover zoom effect on images
- Click to open fullscreen lightbox modal
- Close lightbox by clicking outside or close button

### 6. Reservation Section
- Booking form with:
  - Name input
  - Date picker
  - Time picker
  - Number of people selector
- Info cards explaining benefits
- Form validation

### 7. Testimonials Section
- Three customer review cards
- Avatar, name, and star ratings
- Quote styling with decorative elements

### 8. Contact Section
- Contact form (Name, Email, Message)
- Cafe details (Address, Phone, Email, Hours)
- Google Maps embed
- Split layout design

### 9. Footer
- Logo and description
- Quick links navigation
- Menu categories
- Contact information
- Social media icons
- Copyright and legal links

## 🎭 Animations & Effects

- **Scroll Animations**: Fade-in on scroll using Intersection Observer
- **Hover Effects**: Transform and shadow changes on cards and buttons
- **Image Transitions**: Smooth zoom effects on hover
- **Loading States**: Skeleton loaders for images
- **Smooth Scrolling**: CSS scroll-behavior

## 📱 Responsive Design

Breakpoints:
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

Mobile optimizations:
- Hamburger menu navigation
- Single column layouts
- Touch-friendly button sizes
- Optimized image sizes

## 🎯 UI/UX Highlights

- **Box shadows** for depth and elevation
- **Rounded corners** (8px–16px) for modern feel
- **Gradient overlays** with plant/green themes
- **Smooth transitions** (0.3s ease) for interactive elements
- **Focus states** on form inputs with ring effect
- **Loading indicators** for better perceived performance

## 🖼️ Images

All images are sourced from Unsplash and include:
- Plant cafe interiors with greenery
- Coffee cups and beverages
- Organic food and desserts
- Cozy seating areas
- Botanical decorations

## 🚀 Technical Details

- **Framework**: React 18+ with functional components
- **Styling**: Vanilla CSS (no frameworks)
- **State Management**: React useState hooks
- **TypeScript**: Full type safety
- **No External Libraries**: Pure React + CSS implementation
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation

## 💡 Key Components

### useScrollReveal Hook
Automatically reveals elements as they enter the viewport using Intersection Observer API.

### Image Slider
Auto-rotating hero slider with manual controls and smooth fade transitions.

### Lightbox Modal
Full-screen image viewer with smooth open/close animations.

### Filter System
Dynamic menu filtering without page reload.

## 🎨 Design Philosophy

1. **Calm & Peaceful**: Soft colors and ample whitespace
2. **Nature-Inspired**: Plant emojis and green color scheme
3. **Modern & Clean**: Contemporary design patterns
4. **Instagram-Ready**: Highly visual and shareable
5. **User-Focused**: Intuitive navigation and clear CTAs

## 📝 Notes

- All forms are UI-only (no backend integration)
- Mock data used for menu items and testimonials
- Images load with lazy loading for performance
- Fully functional navigation and interactions
- Production-ready code structure

---

Built with ❤️ and 🌿
