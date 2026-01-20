const requiredEnvVars = [
  "DATABASE_PATH",
  "ACCESS_TOKEN_SECRET",
  "REFRESH_TOKEN_SECRET",
];

function checkEnvVariables() {
  const missing = requiredEnvVars.filter((envVar) => !process.env[envVar]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}\n` +
        "Check .env file to make sure all required variables are set.",
    );
  }
}

export const config = {
  database: {
    path: process.env.DATABASE_PATH,
  },

  server: {
    port: Number.parseInt(process.env.PORT || "8080", 10),
    nodeEnv: process.env.NODE_ENV || "development",
  },

  jwt: {
    accessTokenSecret: process.env.ACCESS_TOKEN_SECRET,
    refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || "15m",
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  },

  seed: {
    userPassword: process.env.SEED_USER_PASSWORD || "defaultPassword123",
  },
};

checkEnvVariables();

export default config;
