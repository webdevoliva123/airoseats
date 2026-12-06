require('../env/env.config')
import { defineConfig } from 'drizzle-kit'
const path = require("path")


export default defineConfig({
    schema: path.resolve(process.cwd(), "src", "database", "schema", "*ts"),
    out: path.resolve(process.cwd(), "src", "database", "migrations"),
    dialect: "mysql",
    dbCredentials: {
       url :  process.env.DATABASE_URL!,

    }
})