# Word Formation Game

## Overview

This is a web-based word formation game built with React and Express. Players are given a pool of letter cards and must form valid English words within a time limit to score points. The game includes features like audio feedback, score tracking, benchmark comparison, and a leaderboard system. The application uses a full-stack architecture with a React frontend, Express backend, and PostgreSQL database for persistent data storage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **State Management**: Zustand with subscribeWithSelector middleware for lightweight, reactive state management
- **UI Components**: Comprehensive design system using Radix UI primitives with shadcn/ui styling
- **Styling**: Tailwind CSS for utility-first styling with custom CSS variables for theming
- **Build Tool**: Vite for fast development and optimized production builds
- **3D Graphics**: React Three Fiber ecosystem (@react-three/fiber, @react-three/drei, @react-three/postprocessing) for potential 3D enhancements
- **Data Fetching**: TanStack React Query for server state management and caching

### Backend Architecture
- **Runtime**: Node.js with Express framework for RESTful API endpoints
- **Language**: TypeScript with ES modules for consistency across the stack
- **Development**: TSX for TypeScript execution in development mode
- **Production**: ESBuild for efficient server-side bundling
- **Storage Layer**: Abstract storage interface with in-memory implementation for game statistics

### Data Storage Solutions
- **Database**: PostgreSQL configured via Neon Database serverless driver
- **ORM**: Drizzle ORM with code-first schema definition for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Tables**: Users table for authentication and game_results table for score tracking

### Game Logic and Content
- **Word Validation**: In-memory English word dictionary with common 2+ letter words
- **Letter Generation**: Weighted random letter generation based on English language frequency
- **Scoring System**: Dynamic scoring with benchmark comparison against top 50% of players
- **Game Mechanics**: 2-minute time limit with card selection and word formation gameplay

### Audio System
- **Audio Management**: Zustand store for centralized audio state management
- **Sound Effects**: Hit sounds for interactions and success sounds for valid words
- **Mute Control**: Global mute/unmute functionality with default muted state

### Development and Build
- **Hot Reload**: Vite development server with HMR for fast iteration
- **Asset Handling**: Support for 3D models (GLTF/GLB) and audio files (MP3/OGG/WAV)
- **GLSL Support**: Shader support for potential visual effects
- **Error Handling**: Runtime error overlay for development debugging

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm** and **drizzle-kit**: Type-safe ORM and migration tools
- **express**: Web framework for REST API endpoints
- **react** and **react-dom**: UI framework and rendering

### UI and Design System
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **@fontsource/inter**: Inter font family for consistent typography
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating component variants
- **lucide-react**: Icon library for UI elements

### State Management and Data
- **zustand**: Lightweight state management solution
- **@tanstack/react-query**: Server state management and caching
- **zod**: Runtime type validation for forms and API data

### Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **esbuild**: Production bundling for server code

### 3D Graphics and Audio
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Helper components for React Three Fiber
- **@react-three/postprocessing**: Post-processing effects
- **vite-plugin-glsl**: GLSL shader support

### Session and Authentication
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **express-session**: Session middleware (implied dependency)