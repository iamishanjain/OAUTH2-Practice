import dotenv from "dotenv";
process.loadEnvFile();

export const ServerConfig = {
  PORT: Number(process.env.PORT) || 3000,
  sessionSecret: process.env.SESSION_SECRET || "super-strong-random-string",
  google: {
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID! || "",
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET! || "",
    GOOGLE_REDIRECT_URI: process.env.GOOGLE_REDIRECT_URI! || "",
    GOOGLE_SCOPES: (process.env.GOOGLE_SCOPES || "openid email profile").split(
      " "
    ),
    GOOGLE_AUTH_ENDPOINT: "https://accounts.google.com/o/oauth2/v2/auth",
    GOOGLE_TOEKN_ENDPOINT: "https://oauth2.googleapis.com/token",
    USER_INFO_ENDPOINT: "https://openidconnect.googleapis.com/v1/userinfo",
  },
};

if (
  !ServerConfig.google.GOOGLE_CLIENT_ID ||
  !ServerConfig.google.GOOGLE_CLIENT_SECRET
) {
  throw new Error("Google OAuth env vars missing");
}
