# Hindi AnimeX

A Next.js application for anime enthusiasts featuring an AI-powered recommendation system using Google AI Studio API.

## Features

- 🎨 Anime-themed UI with dynamic backgrounds and animations
- 🤖 AI-powered anime recommendation chatbot
- 📱 Responsive design for all devices
- 🚀 Built with Next.js, TypeScript, and Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn
- Google AI Studio API key

### Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/hindi-animex.git
cd hindi-animex
```

2. Install dependencies

```bash
npm install
# or
yarn install
```

3. Set up environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Google AI Studio API key.

4. Run the development server

```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── public/          # Static assets
│   └── images/      # Image assets
├── src/
│   ├── app/         # Next.js App Router
│   │   ├── api/     # API routes
│   │   ├── chat/    # Chat page
│   │   └── page.tsx # Home page
│   ├── components/  # Reusable components
│   ├── lib/         # Utility libraries
│   ├── styles/      # Global styles
│   └── utils/       # Helper functions
├── .env.local.example # Environment variables example
├── next.config.js   # Next.js configuration
├── package.json     # Project dependencies
├── postcss.config.js # PostCSS configuration
├── tailwind.config.js # Tailwind CSS configuration
└── tsconfig.json    # TypeScript configuration
```

## Technologies Used

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS, Framer Motion
- **AI**: Google AI Studio API (Gemini Pro)
- **Deployment**: Vercel (recommended)

## License

This project is licensed under the MIT License.