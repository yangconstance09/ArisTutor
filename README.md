# ArisTutor

A peer-to-peer academic support platform where students can seamlessly switch between receiving help and providing it, built around a shared internal credit system.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account

### Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Update .env.local with your credentials:
# VITE_SUPABASE_URL=https://ldaqeniugiyvtyiphmih.supabase.co
# VITE_SUPABASE_ANON_KEY=your-anon-key
# VITE_STRIPE_PUBLISHABLE_KEY=your-stripe-key

# Start development server
npm run dev
```

Visit `http://localhost:3000`

## 📁 Project Structure

```
ArisTutor/
├── src/
│   ├── components/     # React components
│   ├── pages/          # Page components
│   ├── hooks/          # Custom React hooks
│   ├── services/       # API services
│   ├── utils/          # Utility functions
│   └── types/          # TypeScript types
├── supabase/
│   ├── functions/      # Edge Functions
│   └── storage-setup.sql
└── public/             # Static assets
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - TypeScript type checking

## ✨ Features

- ✅ User authentication (Supabase Auth)
- ✅ Onboarding flow
- ✅ Dashboard with dual mode (Student/Tutor)
- ✅ Credit system with Stripe integration
- ✅ File uploads (avatars, verification docs)
- ✅ Password reset
- ✅ Session management
- ✅ Real-time notifications
- ⚠️ Video calls (WebRTC - pending Daily.co integration)
- ⚠️ Collaborative whiteboard

## 🔧 Tech Stack

- **Frontend**: React 18.3, TypeScript, Vite
- **UI**: Tailwind CSS, Radix UI, Lucide Icons
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Edge Functions)
- **Payment**: Stripe
- **Deployment**: Vercel

## 📚 Documentation

- [Deploy to Production](./DEPLOY-TO-PRODUCTION.md) - Production deployment guide
- [Deploy Edge Functions](./DEPLOY-EDGE-FUNCTIONS.md) - Supabase Edge Functions deployment
- [Stripe Setup](./STRIPE-SETUP.md) - Stripe payment integration guide
- [Requirements](./requirements.md) - Product requirements document
- [Technical Specification](./technical-specification.md) - Technical architecture

## 🌐 Deployment

Deployed at: **https://aristutor.ca**

See [DEPLOY-TO-PRODUCTION.md](./DEPLOY-TO-PRODUCTION.md) for deployment instructions.

## 📝 License

Private project
