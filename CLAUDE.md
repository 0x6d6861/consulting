# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands

```bash
# Development
npm run dev          # Start development server with hot reload using tsx
npm run build        # Build for production using tsup
npm run start        # Start production server

# Code Quality
npm run lint         # Lint and format code with Biome (auto-fixes issues)
npm test             # Run tests with Vitest

# Dependencies
npm install          # Install dependencies (runs typesync postinstall)
```

## Project Architecture

This is a modern TypeScript backend API template built with:

- **Hono.js** - Ultra-fast web framework as the core server
- **hono-openapi** - Automatic OpenAPI spec generation with type safety
- **Factory Pattern** - Centralized app creation with middleware setup in `src/api/factory.ts`
- **Event-Driven Architecture** - Using `@hono/event-emitter` for decoupled operations
- **Module-Based Structure** - Feature modules in `src/api/modules/` with corresponding schemas

### Key Architecture Files

- `src/server.ts` - Main application entry point with OpenAPI documentation endpoints
- `src/api/factory.ts` - App factory with OpenTelemetry, event emitter, and compression middleware
- `src/api/index.ts` - Main API router combining all feature modules
- `src/config/env.ts` - Environment variable validation using envalid

### Module Structure Pattern

Each feature follows this structure:
```
src/api/
├── modules/[feature].ts    # Route handlers and business logic
├── schema/[feature].ts     # Zod schemas with OpenAPI extensions
└── events/                 # Event handlers and types
```

### Development Standards

- **TypeScript**: Strict mode enabled, use `@/` path aliases for imports
- **Validation**: All inputs validated with Zod schemas that include OpenAPI documentation
- **API Documentation**: Every endpoint must have OpenAPI descriptions and examples
- **Event System**: Emit events for important operations using `c.get("emitter").emit(c, "event:name", payload)`
- **Code Style**: Biome for formatting (tabs, double quotes) and linting

### Testing

- **Framework**: Vitest with global test functions
- **Structure**: Tests in `/test` directory
- **Pattern**: Test HTTP endpoints directly using `app.request()`

### API Documentation Endpoints

- `/openapi` - Raw OpenAPI specification
- `/docs` - Interactive Scalar API reference  
- `/llms.txt` - Markdown documentation export

### Environment Configuration

Required environment variables validated by envalid:
- `NODE_ENV` - Environment mode (development/production/test)
- `PORT` - Server port (default: 3000)