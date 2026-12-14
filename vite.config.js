import { defineConfig } from "vite";
import { resolve } from "node:path";

const repo = Deno.env.get("GITHUB_REPOSITORY");
const base = repo ? `/${repo.split("/")[1]}/` : "/";

export default defineConfig({
	base,
	build: {
		rollupOptions: {
			input: {
				main: resolve(
					import.meta.dirname,
					"index.html",
				),
				docs: resolve(import.meta.dirname, "docs.html"),
			},
		},
	},
});
