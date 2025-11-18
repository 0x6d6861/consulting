import { describeRoute } from "hono-openapi";
import { resolver, validator as zValidator } from "hono-openapi/zod";
import { factory } from "@/api/factory";
import { paramSchema, responseSchema } from "@/api/schema/health";

export const app = factory.createApp().get(
	"/:name",
	describeRoute({
		description: "Say hello to the user",
		responses: {
			200: {
				description: "Successful response",
				content: {
					"text/plain": { schema: resolver(responseSchema) },
				},
			},
		},
	}),
	zValidator("param", paramSchema),
	async (c) => {
		const { name } = await c.req.valid("param");
		c.get("emitter").emit(c, "hello:read", { name: name || "" });
		return c.json({
			name,
		});
	},
);
