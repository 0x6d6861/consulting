import { describeRoute } from "hono-openapi";
import { resolver, validator as zValidator } from "hono-openapi/zod";
import { factory } from "../factory";
import { authResponseSchema, loginSchema } from "../schema/auth";

export const auth = factory.createApp();

auth.post(
	"/login",
	describeRoute({
		description: "User login",
		responses: {
			200: {
				description: "Successful login",
				content: {
					"application/json": { schema: resolver(authResponseSchema) },
				},
			},
		},
	}),

	zValidator("json", loginSchema),

	async (c) => {
		const { username, password } = await c.req.json();
		if (username === "admin" && password === "iklwa") {
			c.get("emitter").emit(c, "auth:login", { username });
			return c.json({ token: "fake    -jwt-token" });
		} else {
			return c.json({ error: "Invalid credentials" }, 401);
		}
	},
);
