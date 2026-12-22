import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const db = new MongoClient(process.env.MONGODB_URI || "mongodb://localhost:27017").db("krishihaat");
const text = { type: "string", required: false };
const google = process.env.GOOGLE_CLIENT_ID
  ? { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } }
  : {};

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: google,
  // The same email is the same person: Google and email/password sign-ins share one account
  account: { accountLinking: { enabled: true, trustedProviders: ["google", "email-password"], requireLocalEmailVerified: false } },
  user: {
    additionalFields: {
      role: { ...text, defaultValue: "user" },
      phone: text, district: text, address: text, farmName: text,
      isVerified: { type: "boolean", defaultValue: false, input: false },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      const fail = (message) => { throw new APIError("BAD_REQUEST", { message }); };
      if (ctx.path === "/update-user" && ctx.body?.role !== undefined) fail("Role cannot be changed");
      if (ctx.path === "/sign-up/email") {
        const { password = "", role, farmName } = ctx.body;
        if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) fail("Password needs an uppercase and a lowercase letter");
        if (role === "operator" && !farmName?.trim()) fail("Farm name is required");
      }
    }),
  },
  databaseHooks: {
    user: { create: { before: async (user) => ({ data: { ...user, role: user.role === "operator" ? "operator" : "user", isVerified: false } }) } },
  },
  plugins: [jwt()],
});