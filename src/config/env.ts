import dotenv from "dotenv";
import { cleanEnv, num, str } from "envalid";

dotenv.config();

export const env = cleanEnv(process.env, {
	NODE_ENV: str({
		choices: ["development", "local", "production", "test"],
		devDefault: "test",
	}),
	PORT: num({ desc: "Service port", devDefault: 3000 }),
});
