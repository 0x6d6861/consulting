import { defineHandlers } from "@hono/event-emitter";
import type { AvailableEvents } from "./types";

export const handlers = defineHandlers<AvailableEvents>({
	"hello:read": [
		(_c, user) => {
			console.log("Event Received => ", user);
		},
	],
	health: [
		(_c, payload) => {
			console.log("Health Check => ", payload.datetime.toISOString());
		},
	],
	"auth:login": [
		(_c, user) => {
			console.log("User Logged In Successfully => ", user.username);
		},
	],
});
