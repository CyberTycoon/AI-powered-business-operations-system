import { defineConfig } from "drizzle-kit"

export default defineConfig({
<<<<<<< HEAD
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})
=======
  dialect: "postgresql",
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
