import type { Emitter } from "@hono/event-emitter";
import type { AvailableEvents } from "./events/types";

export type Env = {
	// Bindings: {};
	Variables: {
		emitter: Emitter<AvailableEvents>;
	};
};
