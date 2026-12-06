require('../env/env.config')
import {drizzle} from "drizzle-orm/node-postgres"
import { Pool } from "pg";

const pool =  new Pool({
    connectionString : process.env.DATABASE_URL!,
    ssl : false
})

pool.on("connect", () => {
    console.log("Database client connected successfully");
})

pool.on("error",(error) => {
    console.error("Database connection error:", error);
})

const connectDB = async () => await pool.query("SELECT 1");

const db = drizzle({
   client : pool,
})

module.exports = { 
    connectDB,
    db
};