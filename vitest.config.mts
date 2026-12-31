import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// A zone with clock changes, so tests give the same result everywhere and cover those days.
process.env.TZ = "America/New_York";

const project = (name: string) => ({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { name, include: [`tests/${name}/**/*.test.ts`] },
});

export default defineConfig({ test: { projects: [project("unit"), project("rules")] } });
