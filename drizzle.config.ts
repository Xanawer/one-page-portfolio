import { type Config } from "drizzle-kit";

import { env } from "@simple/env";

export default {
  schema: "./src/server/db/schema.ts",
  dialect: "postgresql",
  out: "./drizzle",
  dbCredentials: {
    url: env.DATABASE_URL_UNPOOLED,
  },
  tablesFilter: ["one-page-portfolio_*"],
} satisfies Config;
