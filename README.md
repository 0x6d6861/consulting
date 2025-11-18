# Template Backend API

A modern, high-performance TypeScript backend template using Hono.js with OpenAPI documentation, events system, and comprehensive developer tooling.

## 🚀 Features

- [Hono.js](https://hono.dev/) - Ultra-fast, lightweight, web-standards-based backend framework
- 📚 Comprehensive API Documentation:
  - [hono-openapi](https://github.com/honojs/hono-openapi) for OpenAPI spec generation
  - [Scalar](https://github.com/scalar/scalar) for interactive API reference
  - Markdown documentation export
- ✨ Developer Experience:
  - [TypeScript](https://www.typescriptlang.org/) with strict type checking
  - [Biome](https://biomejs.dev/) for linting and formatting
  - [tsup](https://tsup.egoist.dev/) for optimized bundling
  - [tsx](https://github.com/esbuild-kit/tsx) for fast TypeScript execution
- 🛡️ Validation & Type Safety:
  - [Zod](https://zod.dev/) for runtime type validation
  - [envalid](https://github.com/af/envalid) for environment variables
- 🔄 Event System with [@hono/event-emitter](https://github.com/honojs/hono/tree/main/packages/event-emitter)
- 📊 Observability with [@hono/otel](https://github.com/honojs/hono/tree/main/packages/otel)
- 🧪 Testing with [Vitest](https://vitest.dev/)
- 🐳 Docker support
- 🔄 Git hooks with [husky](https://typicode.github.io/husky/)

## 📋 Prerequisites

- Node.js 18+ (LTS recommended)
- npm 11+ (specified in package.json)

## 🛠️ Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/powwater/template-be.git
   cd template-be
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

The server will be available at `http://localhost:3000` (or your configured port).

## � Available Scripts

- `npm run dev` - Start development server with hot reload using tsx
- `npm run build` - Build for production using tsup
- `npm run start` - Start production server
- `npm run lint` - Lint and format code with Biome
- `npm test` - Run tests with Vitest

## 📁 Project Structure

```
src/
├── api/              # API routes and handlers
│   ├── events/       # Event system handlers
│   ├── modules/      # Feature modules (auth, hello)
│   └── schema/       # Zod schemas for validation
├── config/           # Configuration (env vars)
└── server.ts         # Main application entry
```

## � API Documentation

The API documentation is available at three endpoints:

- `/openapi` - Raw OpenAPI specification
- `/docs` - Interactive API reference powered by Scalar
- `/llms.txt` - Markdown documentation

## ⚙️ Environment Variables

The application uses envalid for environment variable validation:

Required variables:
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

## � Docker Support

Build and run with Docker:

```bash
docker build -t template-be .
docker run -p 3000:3000 template-be
```

## 🧪 Testing

Run the test suite:

```bash
npm test
```

The project uses Vitest for unit and integration testing.

## 📝 Development Guidelines

- Use strict TypeScript mode
- Validate all inputs using Zod schemas
- Document API endpoints with OpenAPI annotations
- Write tests for new features
- Use the event system for decoupled operations
- Follow the established project structure
- Run linting before committing

## 🔧 Adding New Modules

The project uses a modular structure for API endpoints. To add a new module:

1. Create a Schema File:
   ```typescript
   // src/api/schema/your-module.ts
   import { z } from "zod";
   import "zod-openapi/extend";

   export const requestSchema = z.object({
     field: z.string().openapi({ example: "example" })
   });

   export const responseSchema = z.object({
     result: z.string()
   }).openapi({ example: { result: "success" } });
   ```

2. Create the Module File:
   ```typescript
   // src/api/modules/your-module.ts
   import { describeRoute } from "hono-openapi";
   import { resolver, validator } from "hono-openapi/zod";
   import { factory } from "@/api/factory";
   import { requestSchema, responseSchema } from "@/api/schema/your-module";

   export const app = factory.createApp()
     .post("/endpoint",
       describeRoute({
         description: "Your endpoint description",
         responses: {
           200: {
             description: "Success response",
             content: {
               "application/json": { schema: resolver(responseSchema) }
             }
           }
         }
       }),
       validator("json", requestSchema),
       async (c) => {
         const data = await c.req.valid("json");
         
         // Emit events if needed
         c.get("emitter").emit(c, "module:event", data);
         
         return c.json({ result: "success" });
       }
     );
   ```

3. Register the Module:
   ```typescript
   // src/api/index.ts
   import { yourModule } from "./modules/your-module";
   
   // Add to existing routes
   app.route("/your-module", yourModule);
   ```

4. Add Event Handlers (Optional):
   ```typescript
   // src/api/events/handler.ts
   import { Events } from "./types";
   
   export const handlers: Events = {
     "module:event": (ctx, payload) => {
       console.log("Event handled:", payload);
     }
   };
   ```

Best Practices for Modules:
- Use descriptive names for schemas and routes
- Always validate inputs with Zod schemas
- Document all endpoints with OpenAPI descriptions
- Emit events for important operations
- Keep modules focused and single-responsibility
- Add tests for all new endpoints

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request