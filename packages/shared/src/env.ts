import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.string().url(),
  API_URL: z.string().url().default("http://localhost:3000"),
  PORT: z.coerce.number().int().positive().default(3000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
});

export type Env = z.infer<typeof schema>;

function readEnv(): Record<string, string | undefined> {
  // @ts-expect-error Deno is not part of the standard types
  if (typeof Deno !== "undefined") {
    // @ts-expect-error Deno is not part of the standard types
    return Deno.env.toObject();
  }
  return process.env as Record<string, string | undefined>;
}

function parse(): Env {
  const parsed = schema.safeParse(readEnv());
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  ${i.path.join(".")}: ${i.message}`)
      .join("\n");
    throw new Error(`Invalid environment variables:\n${issues}`);
  }
  return parsed.data;
}

export const env = parse();
