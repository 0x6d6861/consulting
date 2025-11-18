import { z } from "zod";

import "zod-openapi/extend";

export const loginSchema = z.object({
	username: z.string().openapi({ example: "Steven" }),
	password: z.string(),
});

export const authResponseSchema = z.object({
	token: z.string().openapi({ example: "fake-jwt-token" }),
});
