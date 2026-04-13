import fs from "node:fs/promises";
import path from "node:path";
import { cors } from "@elysiajs/cors";
import Elysia, { status } from "elysia";

export const elysia = new Elysia({ prefix: "api" })
	.use(cors())
	.post("/save", async ({ body }) => {
		if (!import.meta.env.DEV) return status("Forbidden");
		if (typeof body !== "object" || body === null) return status("Bad Request");
		const filePath = path.join("src", "content", "home.json");
		const file = await fs.readFile(filePath, "utf-8");
		const initialData = JSON.parse(file);
		const changes: Record<string, string> = body;
		const updatedData = initialData;
		for (const key in changes) {
			updatedData[key] = changes[key];
		}
		fs.writeFile(filePath, JSON.stringify(updatedData));
		return status("OK");
	});

elysia.listen(3000);
console.log("Elysia editor server started at 3000");
