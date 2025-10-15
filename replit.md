# AI Agent Assistant

## Overview

An AI-powered task execution assistant that enables users to control browser actions through natural language commands using voice or text input. The application provides a conversational interface similar to ChatGPT/Claude, where users can request tasks like "open YouTube" or "search for restaurants nearby" and the AI agent interprets and executes these commands in real-time.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript and Vite as the build tool

**UI Component System**: Shadcn/ui (New York style) built on Radix UI primitives
- Provides accessible, unstyled components customized through Tailwind CSS
- Component aliases configured for clean imports (`@/components`, `@/lib`, `@/hooks`)

**Styling Approach**: 
- Tailwind CSS with custom design tokens following a hybrid system inspired by conversational AI interfaces (ChatGPT, Claude, Perplexity) and Material Design 3
- Dark mode primary with light mode support via CSS variables
- Custom color palette centered around deep blue-gray backgrounds with vivid blue accents for AI interactions
- Typography uses Inter for UI/body text and JetBrains Mono for code/commands

**State Management**:
- TanStack Query (React Query) for server state management
- Query client configured with infinite stale time and disabled auto-refetching for predictable caching behavior
- Local React state for UI interactions (voice recording, message input)

**Routing**: Wouter for lightweight client-side routing
- Routes: `/` (Home/Hero), `/chat` (Main chat interface), 404 fallback

**Key UI Patterns**:
- Conversational chat interface with message bubbles (user/assistant roles)
- Task cards displaying execution status (pending, running, completed, failed)
- Voice input with visual feedback (pulse animation, processing states)
- Theme toggle supporting light/dark modes with localStorage persistence

### Backend Architecture

**Runtime**: Node.js with Express.js server

**API Design**: RESTful JSON API with the following endpoints:
- `GET /api/messages` - Retrieve conversation history
- `POST /api/messages` - Send user message, receive AI response and create tasks
- `GET /api/tasks` - Retrieve task list
- `POST /api/tasks/:id/execute` - Execute specific task (referenced but not fully implemented)

**AI Integration**: OpenAI GPT-4 for natural language understanding
- Command analysis and intent extraction
- Converts user messages into structured task intents with actions, targets, and parameters
- Graceful degradation when API key not configured

**Development Server**: 
- Vite middleware mode for HMR during development
- Custom logging middleware tracking API request/response performance
- Error handling middleware for standardized error responses

### Data Storage Solutions

**Current Implementation**: In-memory storage using Map data structures
- Messages stored with id, role, content, timestamp
- Tasks stored with id, title, status, description, createdAt
- Data persists only during server runtime (lost on restart)

**Database Schema (Prepared for PostgreSQL)**:
- Drizzle ORM configured with PostgreSQL dialect
- Schema defined for `messages` and `tasks` tables with UUID primary keys
- Migration system ready via `drizzle-kit push`
- Connection configured via `@neondatabase/serverless` driver
- **Note**: Database integration is configured but currently using fallback memory storage

**Validation**: Zod schemas derived from Drizzle table definitions for runtime type safety

### Authentication and Authorization

**Current State**: No authentication implemented
- Public access to all endpoints
- No user session management
- No authorization checks

**Session Infrastructure Ready**:
- `connect-pg-simple` dependency present for PostgreSQL-backed sessions
- Would enable multi-user support when authentication is added

### External Dependencies

**AI Services**:
- OpenAI API (GPT-4) for natural language processing and command interpretation
- Requires `OPENAI_API_KEY` environment variable

**Database**:
- PostgreSQL (via Neon serverless driver) - configured but not actively used
- Requires `DATABASE_URL` environment variable for activation
- Currently falls back to in-memory storage when database not provisioned

**UI Component Libraries**:
- Radix UI primitives for accessible component foundations
- Shadcn/ui component system built on Radix
- Lucide React for iconography
- Embla Carousel for carousel functionality
- CMDK for command menu patterns

**Development Tools**:
- Replit-specific Vite plugins for error overlays, cartographer, and dev banner
- Runtime error modal for enhanced debugging experience

**Build & Deployment**:
- Vite for frontend bundling and development server
- esbuild for server-side code bundling
- TypeScript for type checking across the stack