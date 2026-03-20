# Boilerplate Test

A production-ready Next.js boilerplate project built with TypeScript, React, and CSS Modules.

## Features

- ⚡ **Next.js 14** - React framework with App Router
- 🔷 **TypeScript** - Type safety and better developer experience
- ⚛️ **React 18** - Latest React features
- 🎨 **CSS Modules** - Scoped CSS styling
- 📏 **ESLint** - Code linting and quality
- 🎯 **Prettier** - Code formatting
- 🔧 **Absolute Imports** - Clean import paths with `@/` prefix

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking

## Project Structure

```
├── src/
│   ├── app/                # App router pages and layouts
│   ├── components/         # Reusable UI components
│   ├── styles/             # Global styles and CSS modules
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Utility functions
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
├── .eslintrc.json          # ESLint configuration
└── .prettierrc             # Prettier configuration
```

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [React Documentation](https://reactjs.org/docs)
- [CSS Modules](https://github.com/css-modules/css-modules)

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.