# Orienteen Homepage Development Guide

## Project Overview
Modern, mobile-first homepage for Orienteen - Africa's Career Discovery Platform for Teens. Built with Next.js 14+, TypeScript, and Tailwind CSS with animations via Framer Motion.

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Linting**: ESLint
- **Package Manager**: npm

## Key Design Requirements
- Clean, minimalist Linktree-inspired design
- Mobile-first, stacked-card layout
- Strong CTA-based structure
- Smooth micro-animations and transitions
- Responsive across all devices

## Section Structure
1. **Sticky Navigation Bar** - Logo, nav links, Join CTA
2. **Hero Section** - Badge, headline, subtext, CTAs, carousel
3. **Social Proof Strip** - Trust metrics
4. **Problem Section** - 2-column card layout
5. **Services Cards** - 5 stacked cards (Linktree-style)
6. **Featured Program** - Career Proof Series highlight
7. **Resources Section** - Download cards
8. **Partnership Section** - School outreach B2B
9. **Testimonials** - Carousel of student quotes
10. **Community CTA** - Email signup
11. **Footer** - Multi-column layout

## Development Workflow
1. Run `npm run dev` to start development server (localhost:3000)
2. Create components in `src/components/`
3. Use Tailwind utilities for styling
4. Add Framer Motion animations for micro-interactions
5. Update styles in `src/app/globals.css` and Tailwind config
6. Test responsiveness on mobile, tablet, desktop

## Running the Project
```bash
npm run dev        # Start development server
npm run build      # Create production build
npm run start      # Start production server
npm run lint       # Run ESLint
```

## Design System
- **Primary Colors**: Deep Blue/Purple
- **Secondary**: Warm Yellow/Orange Accent
- **Background**: Off White/Soft Gray
- **Typography**: Bold modern heading font + Clean sans-serif body

## Component Architecture
- Page components in `src/app/`
- Reusable components in `src/components/`
- Layout components for sections
- Individual card/button components
- Custom hooks for animations and interactions
