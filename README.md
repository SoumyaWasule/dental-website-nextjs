# Smile Haven Dental Website

A premium, professional dental clinic website built with Next.js, React, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

- **Next.js 14** (App Router)
- **React 18** (Functional Components)
- **Tailwind CSS** (Styling)
- **Framer Motion** (Animations)
- **TypeScript** (Type Safety)

## 📁 Project Structure

```
dental-website/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles & Tailwind
│   │   ├── layout.tsx       # Root layout with Header/Footer
│   │   └── page.tsx         # Main page component
│   └── components/
│       ├── Header.tsx       # Sticky navigation
│       ├── Hero.tsx         # Hero section with animations
│       ├── About.tsx        # About section
│       ├── Services.tsx     # Services grid
│       ├── CTA.tsx          # Call-to-action section
│       ├── Contact.tsx      # Contact form & info
│       └── Footer.tsx       # Footer
├── public/
│   ├── images/              # Static images
│   └── videos/              # Background videos
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## 🎨 Design Features

### Animations (Framer Motion)
- **Hero Section**: Staggered fade-in with translateY
- **Scroll Reveal**: Elements animate as they enter viewport
- **Service Cards**: Hover lift effect + staggered reveal
- **Smooth Transitions**: Professional easing curves

### Components
- **Sticky Header**: Transparent → solid on scroll
- **Hero**: Full-screen with video/gradient background
- **Services Grid**: 6 cards with hover interactions
- **Contact Form**: Animated form with validation states

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1. Navigate to the project folder:
```bash
cd dental-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📱 Responsive Design

The website is fully responsive:
- **Mobile**: Single column layouts, mobile menu
- **Tablet**: 2-column grids
- **Desktop**: Full layouts with all features

## 🎬 Adding Custom Assets

### Background Video
Place your video file at:
```
public/videos/dental-bg.mp4
```

### Hero Poster Image
Place fallback image at:
```
public/images/hero-poster.jpg
```

## ✨ Key Features

- ✅ Next.js 14 App Router
- ✅ Framer Motion animations
- ✅ Tailwind CSS styling
- ✅ Fully responsive
- ✅ TypeScript
- ✅ Accessible (ARIA labels)
- ✅ SEO optimized
- ✅ Performance optimized
- ✅ Reduced motion support

## 🎯 Animation Strategy

| Section | Animation Type | Timing |
|---------|---------------|--------|
| Hero Headline | Fade + Slide Up | 0.3s delay |
| Hero Subtitle | Fade + Slide Up | 0.5s delay |
| Hero Buttons | Fade + Slide Up | 0.7s delay |
| Service Cards | Staggered Reveal | 0.1s between |
| About Content | Fade + Slide | On scroll |
| Contact Cards | Staggered Fade | On scroll |

---

© 2026 Smile Haven Dental
