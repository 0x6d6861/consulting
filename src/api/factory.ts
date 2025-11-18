import { emitter } from "@hono/event-emitter";
import { otel } from "@hono/otel";
import { NodeSDK } from "@opentelemetry/sdk-node";
import { compress } from "hono/compress";
import { createFactory } from "hono/factory";
import { handlers } from "./events/handler";
import type { Env } from "./types";

// import { ConsoleSpanExporter } from '@opentelemetry/sdk-trace-node'

const sdk = new NodeSDK({
	// traceExporter: new ConsoleSpanExporter(),
});

sdk.start();

export const factory = createFactory<Env>({
	initApp: (app) => {
		app.use("*", otel());
		app.use(emitter(handlers));
		app.use(compress());

		// app.use(async (c, next) => {
		// 	await next();
		// });
	},
});
