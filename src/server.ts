import { serve } from "@hono/node-server";
import { Scalar } from "@scalar/hono-api-reference";
import { createMarkdownFromOpenApi } from "@scalar/openapi-to-markdown";
import { Hono } from "hono";
import { showRoutes } from "hono/dev";
import {
	generateSpecs,
	type OpenApiSpecsOptions,
	openAPISpecs,
} from "hono-openapi";
import { api } from "@/api";
import { env } from "./config/env";

export const app = new Hono();

const openAPIOptions: OpenApiSpecsOptions = {
	documentation: {
		info: {
			title: "Template Backend API",
			version: "1.0.0",
			description: "Backend template API",
		},
	},
};

app.route("/api", api);

app.get("/openapi", openAPISpecs(app, openAPIOptions));

app.get(
	"/docs",
	Scalar({
		theme: "saturn",
		url: "/openapi",
	}),
);

app.get("/llms.txt", async (c) => {
	const content = await generateSpecs(app, openAPIOptions);

	const markdown = await createMarkdownFromOpenApi(JSON.stringify(content));

	return c.text(markdown);
});

if (!env.isProduction) {
	showRoutes(app);
}

const server = serve(
	{
		fetch: app.fetch,
		port: env.PORT,
	},
	(info) => {
		console.log(`Server is running on http://localhost:${info.port}`);
	},
);

process.on("SIGINT", () => {
	server.close();
	process.exit(0);
});
process.on("SIGTERM", () => {
	server.close((err) => {
		if (err) {
			console.error(err);
			process.exit(1);
		}
		process.exit(0);
	});
});
