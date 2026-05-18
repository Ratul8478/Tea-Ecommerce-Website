# 🍵 Auren Tea - Premium Ecommerce

A high-end, production-ready e-commerce platform for a premium tea brand, built with modern web technologies for a cinematic experience.

## ✨ Features

- **Cinematic Hero Carousel**: Responsive sliders with smooth `framer-motion` transitions.
- **Dynamic Product Grid**: Real-time product fetching from **Supabase** with mock fallbacks.
- **Interactive Cart**: Persistence with `zustand` middleware and a sleek glassmorphic sidebar.
- **Secure Checkout**: Integrated with **Razorpay** for seamless payment processing.
- **Glassmorphic UI**: Premium aesthetics using Vanilla CSS and Tailwind utility classes.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.

## 🚀 Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Database/Auth**: [Supabase](https://supabase.com/)
- **Payments**: [Razorpay](https://razorpay.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js 18+
- Supabase Account
- Razorpay Dashboard access

### 2. Installation
```bash
git clone <repository-url>
cd tea-ecommerce
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### 4. Run Development Server
```bash
npm run dev
```

## 🏗️ Project Structure

- `/src/app`: Next.js App Router pages and API routes.
- `/src/components`: Reusable UI components (Hero, Navbar, ProductGrid, etc.).
- `/src/lib`: Utility functions and service initializations (Supabase).
- `/src/store`: Global state management using Zustand.

---

Crafted with ❤️ for Auren Tea.
