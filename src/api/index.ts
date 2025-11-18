import { describeRoute } from "hono-openapi";
import { resolver } from "hono-openapi/zod";
import { app as helloRoutes } from "@/api/modules/hello";
import { responseSchema } from "@/api/schema/health";
import { factory } from "./factory";
import { auth } from "./modules/auth";

export const api = factory
	.createApp()
	.get(
		"/health",
		describeRoute({
			description: "Backend service health status",
			responses: {
				200: {
					description: "Healthy response",
					content: {
						"text/plain": { schema: resolver(responseSchema) },
					},
				},
			},
		}),
		(c) => {
			c.get("emitter").emit(c, "health", { datetime: new Date() });
			return c.text("OK");
		},
	)
	.route("/hello", helloRoutes)
	.route("/auth", auth);

export type ApiType = typeof api;
