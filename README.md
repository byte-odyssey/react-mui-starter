# React + MUI Starter

This is a modern starter template for building React applications with Material UI.

## Features

- **React 19** + **Vite**: Fast development and building.
- **Material UI (MUI) v6**: Comprehensive UI component library.
- **TypeScript**: Static typing for better code quality.
- **pnpm**: Fast, disk space efficient package manager.
- **React Query**: Powerful data synchronization.
- **MSW (Mock Service Worker)**: API mocking for local development.
- **Linting & Formatting**: ESLint, Prettier, and Husky pre-commit hooks.

## Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- pnpm

### Installation

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start the development server:
   ```bash
   pnpm dev
   ```

3. Open your browser at the provided URL (usually `http://localhost:5173`).

### Local API Mocking

This starter includes MSW for mocking API requests locally.
- **Handlers**: Defined in `src/mocks/handlers.ts`
- **Example**: Click the button on the homepage to trigger a mocked API call (`/api/greeting`) which returns "Let's Go".

## Scripts

- `pnpm dev`: Start development server
- `pnpm build`: Build for production
- `pnpm test`: Run tests (Vitest)
- `pnpm lint`: Lint code with ESLint
- `pnpm format`: Format code with Prettier
