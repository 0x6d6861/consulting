# GitHub Copilot Instructions

This is a modern TypeScript backend template using Hono.js. Follow these guidelines when suggesting code:

## Project Overview

- Backend API template using Hono.js with TypeScript
- OpenAPI documentation using hono-openapi
- Event-driven architecture using @hono/event-emitter
- Input validation using Zod
- Testing with Vitest

## Coding Standards

### TypeScript Configuration
- Use strict mode TypeScript
- Follow `tsconfig.json` settings
- Use type imports/exports
- Avoid `any` types

### API Development
```typescript
// Preferred module structure:
import { describeRoute } from "hono-openapi";
import { resolver, validator } from "hono-openapi/zod";
import { factory } from "@/api/factory";
import { requestSchema, responseSchema } from "@/api/schema/module-name";

export const app = factory.createApp()
  .post("/endpoint",
    describeRoute({
      description: "Endpoint description",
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
      // Implementation
    }
  );
```

### Schema Definitions
```typescript
// Use Zod with OpenAPI extensions
import { z } from "zod";
import "zod-openapi/extend";

export const schema = z.object({
  field: z.string().openapi({ example: "example" })
}).openapi({ ref: "SchemaName" });
```

### Event Handling
```typescript
// Event emission
c.get("emitter").emit(c, "event:name", payload);

// Event handler
export const handlers: Events = {
  "event:name": (ctx, payload) => {
    // Handler implementation
  }
};
```

## File Organization

- `/src/api/modules/` - Feature modules
- `/src/api/schema/` - Zod schemas
- `/src/api/events/` - Event handlers
- `/src/config/` - Configuration files

## Testing Patterns

```typescript
// Use Vitest for testing
import { describe, it, expect } from "vitest";
import { app } from "./module";

describe("Module", () => {
  it("should handle request", async () => {
    const res = await app.request("/endpoint", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    expect(res.status).toBe(200);
  });
});
```

## Common Practices

1. **Error Handling**
   ```typescript
   // Use built-in error handling
   if (!data) {
     return c.json({ error: "Not found" }, 404);
   }
   ```

2. **Environment Variables**
   ```typescript
   // Use envalid for validation
   import { str, num, cleanEnv } from "envalid";

   export const env = cleanEnv(process.env, {
     VARIABLE: str()
   });
   ```

3. **OpenAPI Documentation**
   - Always include route descriptions
   - Provide examples in schemas
   - Document all possible responses

## Dependencies to Prefer

- `@hono/node-server` for server
- `@hono/zod-validator` for validation
- `zod` for schema definitions
- `envalid` for environment variables
- `@hono/event-emitter` for events

## Anti-patterns to Avoid

- Don't use Express-style middleware
- Avoid mixing validation approaches
- Don't skip OpenAPI documentation
- Don't use raw `process.env`
- Avoid direct database queries in route handlers

## Performance Considerations

- Use proper error boundaries
- Implement request validation
- Use event emitter for async operations
- Keep modules focused and small
- Use proper TypeScript imports

## Security Best Practices

- Validate all inputs
- Use proper CORS settings
- Implement rate limiting
- Use secure headers
- Validate environment variables

## Module Template

When creating new modules, follow this template:

```typescript
// schema.ts
import { z } from "zod";
import "zod-openapi/extend";

export const requestSchema = z.object({}).openapi({ ref: "Request" });
export const responseSchema = z.object({}).openapi({ ref: "Response" });

// module.ts
import { describeRoute } from "hono-openapi";
import { resolver, validator } from "hono-openapi/zod";
import { factory } from "@/api/factory";
import { requestSchema, responseSchema } from "./schema";

export const app = factory.createApp()
  .post("/",
    describeRoute({
      description: "",
      responses: {
        200: {
          description: "",
          content: {
            "application/json": { schema: resolver(responseSchema) }
          }
        }
      }
    }),
    validator("json", requestSchema),
    async (c) => {
      return c.json({});
    }
  );

// test.ts
import { describe, it, expect } from "vitest";
import { app } from "./module";

describe("Module", () => {
  it("should work", async () => {
    const res = await app.request("/");
    expect(res.status).toBe(200);
  });
});
```
