# ArisTutor - Peer-to-Peer Academic Support Platform

A comprehensive peer-to-peer tutoring platform built with React, TypeScript, and Supabase.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account (or use the provided project)

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Update .env.local with your Supabase credentials
# VITE_SUPABASE_URL=https://your-project.supabase.co
# VITE_SUPABASE_ANON_KEY=your-anon-key

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

## 📁 Project Structure

```
aris-tutor/
├── src/
│   ├── components/     # React components
│   │   ├── ui/        # UI component library (Radix UI)
│   │   └── ...        # Other components
│   ├── pages/         # Page components
│   ├── hooks/         # Custom React hooks
│   ├── contexts/      # React contexts
│   ├── services/      # API services
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript types
│   └── constants/      # Constants
├── public/             # Static assets
└── docs/               # Documentation
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - TypeScript type checking

## 📚 Documentation

- [Requirements](./requirements.md) - Product requirements
- [Technical Specification](./technical-specification.md) - Technical details
- [Migration Guide](./migration-guide.md) - Figma to project migration
- [Implementation Details](./implementation-details.md) - Feature implementation
- [Setup Guide](./setup-guide.md) - Development environment setup

## 🎨 Features

- ✅ User authentication (Supabase Auth)
- ✅ Onboarding flow
- ✅ Dashboard with dual mode (Student/Tutor)
- ✅ Session management
- ✅ Real-time notifications
- ✅ Credit system
- ⚠️ Video calls (UI ready, WebRTC pending)
- ⚠️ Collaborative whiteboard (UI ready, integration pending)
- ❌ Payment integration (planned)
- ❌ File uploads (planned)

## 🔧 Tech Stack

- **Frontend**: React 18.3, TypeScript, Vite
- **UI**: Tailwind CSS v4, Radix UI, Lucide Icons
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Realtime)
- **State**: React Context API
- **Routing**: React Router v6
- **Notifications**: Sonner

## 📝 License

Private project

## 🤝 Contributing

This is a private project. For questions or issues, please contact the project maintainer.
# ArisTutor
