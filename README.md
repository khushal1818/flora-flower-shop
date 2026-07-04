# Flora & Co. — Luxury Flower Shop Website

A premium, fully responsive flower e-commerce website built with **React 19 + Vite + Tailwind CSS + Framer Motion**, showcasing curated European and Indian flower collections.

## ✨ Features

- Fully responsive (mobile, tablet, laptop, desktop)
- Dark / Light mode toggle with localStorage persistence
- Full-screen animated hero with parallax + floating flowers
- Flower Collection with live search, category filters, ratings, wishlist & cart
- Categories, Gallery (masonry layout), Testimonials (Swiper carousel), FAQ (accordion), Contact form
- Sticky navbar with animated mobile menu & live search dropdown
- Shopping cart & wishlist drawers (persisted to localStorage)
- Custom cursor, scroll-to-top button, animated loading screen
- Lazy-loaded images, route-based page transitions, scroll-reveal animations
- SEO meta tags (Open Graph, Twitter Card, description, robots.txt)
- Clean, modular, well-commented component architecture

## 🗂️ Folder Structure

```
src/
├── components/
│   ├── layout/      # Navbar, Footer, MobileMenu, LoadingScreen, CustomCursor, ScrollToTop
│   ├── home/        # Hero, FeaturedCollection, CategoriesPreview, Newsletter
│   ├── flowers/      # FlowerCard, FlowerGrid, CategoryFilter, SearchBar
│   ├── cart/         # CartDrawer
│   ├── wishlist/     # WishlistDrawer
│   ├── testimonials/ # TestimonialsCarousel (Swiper)
│   ├── gallery/      # MasonryGallery
│   ├── faq/          # FAQAccordion
│   ├── contact/      # ContactForm
│   └── common/       # Button, SectionHeading, LazyImage, PageTransition
├── context/          # ThemeContext, CartContext, WishlistContext
├── data/             # flowers.js, testimonials.js, faq.js, gallery.js
├── hooks/            # useLocalStorage
├── pages/            # Home, About, Collection, Categories, Gallery, Testimonials, Contact, FAQ, NotFound
├── App.jsx
├── main.jsx
└── index.css
```

## 🚀 Getting Started

```bash
npm install
npm run dev       # start dev server
npm run build     # production build
npm run preview   # preview production build
```

## 🎨 Theme Tokens (tailwind.config.js)

| Token       | Light       | Dark        |
|-------------|-------------|-------------|
| primary     | #2E8B57     | #66D17A     |
| secondary   | #F4A261     | #F6B26B     |
| accent      | #8E44AD     | #C084FC     |
| background  | #F8F9FA     | #121212     |
| surface     | —           | #1E1E1E     |
| text        | #1F2937     | #F5F5F5     |

## 🧰 Tech Stack

React 19 · Vite · Tailwind CSS 3 · Framer Motion · React Icons · Swiper.js · React Router

## 📦 Production Notes

- Consider code-splitting (`React.lazy`) per route for an even smaller initial bundle.
- Replace placeholder Unsplash imagery and contact details with real brand assets before launch.
- Wire `ContactForm` and the newsletter forms to a real backend/email service.
