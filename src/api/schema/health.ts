import { z } from "zod";

import "zod-openapi/extend";

export const paramSchema = z.object({
	name: z.string().openapi({ example: "Steven" }),
});
//.openapi({ ref: "Param" });

export const responseSchema = z.string().openapi({ example: "OK" });
