
require("../env/env.config")
import { defineConfig } from "drizzle-kit";
import path from "path";

export default defineConfig({
  schema: path.resolve(
    process.cwd(),
    "src/database/repositories/airplane/airplane.model.ts"
  ),

  out: path.resolve(
    process.cwd(),
    "src/configs/drizzle/migrations"
  ),

  dialect: "postgresql",

  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
