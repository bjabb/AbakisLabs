# Abakis Labs - Data Science & AI Consulting Website

## Overview
A professional portfolio website for Abakis Labs, showcasing data science and AI consulting services. The site is currently in "under construction" phase with core pages and navigation implemented.

## Current State
- **Branding**: Abakis Labs with green color scheme (HSL 152)
- **Pages**: Home, About ("Who are we?"), Services
- **Features**: Under construction banner, project showcase, contact section with social links
- **Theme**: Dark/light mode toggle, responsive design

## Tech Stack
- Frontend: React + TypeScript + Vite
- Styling: Tailwind CSS + Shadcn UI
- Routing: Wouter
- State: TanStack React Query

## Project Structure
```
client/
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── ThemeProvider.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── UnderConstructionBanner.tsx
│   │   └── ProjectCard.tsx
│   ├── pages/
│   │   ├── home.tsx
│   │   ├── about.tsx
│   │   └── services.tsx
│   └── App.tsx
server/
├── routes.ts           # API routes (minimal)
└── storage.ts          # In-memory storage
```

## Color Theme
- Primary: Green (HSL 152 70% 40% light / 152 75% 45% dark)
- Gradient text uses: from-primary via-primary/80 to-primary/40

## TODOs
- Replace mock social links with actual URLs in Contact.tsx
- Replace mock email with actual contact email
- Add real project content when available
- Founder information in About page needs real details
