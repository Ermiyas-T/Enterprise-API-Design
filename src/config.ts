const config = {
  env: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT) || 3000,
  debug: process.env.APP_DEBUG === "true",
  appSecret: process.env.APP_SECRET || "",
  logLevel: process.env.LOG_LEVEL || "info",
  auth0: {
    audience: process.env.AUTH0_AUDIENCE || "",
    issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL || "",
    tokenSigningAlg: process.env.AUTH0_TOKEN_SIGNING_ALG || "",
  },
} as const;

export default config;
