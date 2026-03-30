# GreenLeaf Cafe - Components Guide

## 🧩 Component Breakdown

### 1. **Navbar Component** (`/src/app/components/Navbar.tsx`)
**Purpose**: Main navigation header that sticks to the top of the page

**Features**:
- Sticky positioning with scroll detection
- Transparent background on top, white background on scroll
- Smooth scroll to sections on link click
- Mobile-responsive hamburger menu
- Logo with plant icon

**CSS**: `/src/app/styles/Navbar.css`

---

### 2. **Hero Component** (`/src/app/components/Hero.tsx`)
**Purpose**: Eye-catching fullscreen landing section with image slider

**Features**:
- Auto-rotating image slider (3 images, 5-second intervals)
- Dark gradient overlay for text readability
- Heading: "Relax. Sip. Breathe."
- Two CTA buttons (View Menu, Book Table)
- Manual slide indicators at bottom
- Smooth fade transitions between slides

**CSS**: `/src/app/styles/Hero.css`

---

### 3. **About Component** (`/src/app/components/About.tsx`)
**Purpose**: Introduce the cafe's story and values

**Features**:
- Split layout (50/50) - image on left, content on right
- Decorative plant icon overlay on image
- Three highlight cards showing key features:
  - 🌿 Organic Ingredients
  - ☕ Freshly Brewed Coffee
  - 🪴 Calm Green Ambiance
- Hover effects on image and cards

**CSS**: `/src/app/styles/About.css`

---

### 4. **Menu Component** (`/src/app/components/Menu.tsx`)
**Purpose**: Display cafe menu items with filtering

**Features**:
- Category filter buttons (All, Coffee, Snacks, Desserts)
- Dynamic filtering without page reload
- Grid layout (responsive 4-column)
- Each menu card includes:
  - Product image with hover zoom
  - Category badge overlay
  - Name and price
  - "Add to Cart" button
- 8 menu items with real images

**CSS**: `/src/app/styles/Menu.css`

**Data Structure**:
```typescript
interface MenuItem {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
}
```

---

### 5. **Gallery Component** (`/src/app/components/Gallery.tsx`)
**Purpose**: Showcase cafe interior with plant-focused photography

**Features**:
- Masonry-style grid layout
- 8 high-quality images from Unsplash
- Every 3rd item spans 2 rows for visual interest
- Hover effects:
  - Image zoom (scale 1.15)
  - Green gradient overlay
  - Zoom icon appears
- Click to open fullscreen lightbox
- Lightbox features:
  - Dark overlay
  - Close button
  - Click outside to close
  - Prevents body scroll when open
- Lazy loading for performance

**CSS**: `/src/app/styles/Gallery.css`

---

### 6. **Reservation Component** (`/src/app/components/Reservation.tsx`)
**Purpose**: Allow users to book a table

**Features**:
- Split layout (info + form)
- Left side: "Why Book With Us?" with 3 benefit cards
- Right side: Booking form with:
  - Full Name (text input)
  - Date (date picker)
  - Time (time picker)
  - Number of People (dropdown 1-8)
- Form validation (all fields required)
- On submit: Shows alert with booking details
- Auto-resets form after submission

**CSS**: `/src/app/styles/Reservation.css`

---

### 7. **Testimonials Component** (`/src/app/components/Testimonials.tsx`)
**Purpose**: Display customer reviews and social proof

**Features**:
- 3 testimonial cards in a responsive grid
- Each card includes:
  - Emoji avatar
  - Customer name
  - 5-star rating
  - Review text
  - Decorative quote icon
- Hover effects on cards
- Green accent border on left side

**CSS**: `/src/app/styles/Testimonials.css`

---

### 8. **Contact Component** (`/src/app/components/Contact.tsx`)
**Purpose**: Provide contact information and message form

**Features**:
- Split layout (info + form)
- Left side:
  - Intro text
  - 📍 Address
  - 📞 Phone
  - ✉️ Email
  - 🕐 Business Hours
  - Google Maps embed
- Right side: Contact form
  - Name (text input)
  - Email (email input)
  - Message (textarea)
- Form validation and submission alert

**CSS**: `/src/app/styles/Contact.css`

---

### 9. **Footer Component** (`/src/app/components/Footer.tsx`)
**Purpose**: Site footer with links and information

**Features**:
- Dark green gradient background
- 4-column layout:
  1. Logo, description, social icons
  2. Quick navigation links
  3. Menu categories
  4. Contact information
- Bottom bar with copyright and legal links
- Smooth scroll navigation
- Hover effects on all links
- Fully responsive (collapses to 1 column on mobile)

**CSS**: `/src/app/styles/Footer.css`

---

### 10. **ScrollToTop Component** (`/src/app/components/ScrollToTop.tsx`)
**Purpose**: Provide quick way to return to top of page

**Features**:
- Circular button fixed to bottom-right
- Only visible after scrolling down 300px
- Smooth scroll animation to top
- Hover effect (changes color and lifts up)
- Fade in/out animation

**CSS**: `/src/app/styles/ScrollToTop.css`

---

## 🎣 Custom Hooks

### **useScrollReveal** (`/src/app/hooks/useScrollReveal.ts`)
**Purpose**: Automatically animate elements as they enter viewport

**How it works**:
- Uses Intersection Observer API
- Watches all elements with class `animate-on-scroll`
- Adds `animated` class when element enters viewport
- Triggers CSS fade-in and slide-up animation
- 10% threshold for triggering

**Usage**:
```tsx
// In App.tsx
useScrollReveal();

// In any component
<div className="animate-on-scroll">
  Content that will animate
</div>
```

---

## 🎨 Global Styles

### **cafe.css** (`/src/styles/cafe.css`)
Contains:
- CSS variables for colors
- Global resets
- Typography styles
- Button styles (primary, secondary, accent)
- Section and container utilities
- Card styles
- Form input styles
- Responsive breakpoints

### **animations.css** (`/src/app/styles/animations.css`)
Contains:
- Scroll reveal animations
- Staggered delay animations for grids
- Image loading states
- Skeleton loaders
- Pulse animations
- Float animations
- Gradient shift animations

---

## 📱 Responsive Behavior

### Desktop (1200px+)
- Full multi-column layouts
- Large images and hero
- Visible hover effects

### Tablet (768px - 1199px)
- 2-column layouts
- Adjusted spacing
- Medium-sized images

### Mobile (< 768px)
- Single column layouts
- Hamburger menu navigation
- Stacked content
- Touch-friendly buttons
- Smaller font sizes

---

## 🎯 Key Interactions

1. **Smooth Scrolling**: All internal links scroll smoothly to sections
2. **Hover Effects**: Cards, buttons, and images have subtle hover animations
3. **Mobile Menu**: Slides in from right on mobile devices
4. **Image Slider**: Auto-rotates every 5 seconds in hero
5. **Lightbox**: Click gallery images to view fullscreen
6. **Filter Menu**: Click category buttons to filter menu items
7. **Scroll Reveal**: Elements fade in as you scroll down
8. **Scroll to Top**: Button appears after scrolling down

---

## 🚀 Performance Optimizations

- Lazy loading for gallery images
- CSS transitions instead of JavaScript animations
- Intersection Observer for scroll animations (better than scroll events)
- Efficient React component structure
- No unnecessary re-renders
- Minimal dependencies

---

## 🎨 Design Principles

1. **Nature-First**: Green color palette and plant imagery throughout
2. **Spacious**: Ample whitespace for breathing room
3. **Smooth**: All transitions are 0.3s ease
4. **Consistent**: Border radius of 12-16px everywhere
5. **Elevated**: Box shadows for depth and hierarchy
6. **Accessible**: ARIA labels, semantic HTML, keyboard support

---

## 🔧 Customization Guide

### Change Colors
Edit CSS variables in `/src/styles/cafe.css`:
```css
:root {
  --primary: #2e7d32;
  --secondary: #a5d6a7;
  --background: #f1f8f4;
  --accent: #8d6e63;
  --text: #263238;
}
```

### Add Menu Items
Edit the `menuItems` array in `/src/app/components/Menu.tsx`

### Modify Testimonials
Edit the `testimonials` array in `/src/app/components/Testimonials.tsx`

### Change Gallery Images
Edit the `galleryImages` array in `/src/app/components/Gallery.tsx`

### Update Hero Slides
Edit the `heroImages` array in `/src/app/components/Hero.tsx`

---

Built with React + Vanilla CSS ❤️🌿
