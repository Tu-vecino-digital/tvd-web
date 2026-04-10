import fs from "node:fs/promises";
import path from "node:path";
import type { APIContext } from "astro";

export const prerender = false;

export async function POST({ request }: APIContext): Promise<Response> {
	if (!import.meta.env.DEV) return new Response("Not allowed", { status: 403 });
	const filePath = path.join("src", "content", "home.json");
	const file = await fs.readFile(filePath, "utf-8");
	const initialData = JSON.parse(file);
	const changes: Record<string, string> = await request.json();
	const updatedData = initialData;
	for (const key in changes) {
		updatedData[key] = changes[key];
	}
	fs.writeFile(filePath, JSON.stringify(updatedData));
	return new Response("OK", { status: 200 });
}
