const dotenv = require("dotenv");
const path = require("path");

const envFile =
  process.env.NODE_ENV === "production"
    ? ".env.prod"
    : ".env.local";

const result = dotenv.config({
  path: path.resolve(process.cwd(), envFile),
});

if (result.error) {
  console.error("Environment file loading failed:", result.error);
} else {
  console.log(`Environment loaded: ${envFile}`);
}

console.log("PORT:", process.env.PORT);

module.exports = process.env;