import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		coverage: {
			exclude: ["**/node_modules/**"],
		},
		globals: true,
		restoreMocks: true,
	},
	plugins: [tsconfigPaths({})],
	optimizeDeps: { exclude: ["fsevents", "tslib"] },
});
