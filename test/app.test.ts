// import { Hono } from "hono";
// TODO: setup propper testing
// import { testClient } from 'hono/testing'
import { describe, expect, it } from "vitest";
import { app } from "../src/server";

describe("Default", () => {
	// Create the test client from the app instance

	it("should return the default path", async () => {
		const res = await app.request("/api/health");

		expect(res.status).toEqual(200);
		expect(await res.text()).toEqual("OK");
	});
});
