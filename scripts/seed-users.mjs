// Creates the demo accounts through BetterAuth itself, so passwords are hashed the normal way.
import { MongoClient } from "mongodb";
import { auth } from "../lib/auth.js";

const demo = [
  { name: "Arif Hossain", email: "admin@krishihaat.com", password: "Admin@123", role: "admin", district: "Dhaka" },
  { name: "Abdul Karim", email: "karim@krishihaat.com", password: "Operator@123", role: "operator", verified: true, farmName: "Barind Mango Growers", district: "Rajshahi" },
  { name: "Sultana Rahima", email: "sundarban@krishihaat.com", password: "Operator@123", role: "operator", verified: true, farmName: "Sundarban Mou & Matsya Samity", district: "Khulna" },
  { name: "Motin Mia", email: "motin@krishihaat.com", password: "Operator@123", role: "operator", verified: false, farmName: "Motin Agro Farm", district: "Bogura" },
  { name: "Nadia Islam", email: "user@krishihaat.com", password: "User@123", role: "user", district: "Dhaka" },
  { name: "Tanvir Ahmed", email: "tanvir@krishihaat.com", password: "User@123", role: "user", district: "Dhaka" },
];

const client = new MongoClient(process.env.MONGODB_URI);
const users = client.db("krishihaat").collection("user");

for (const u of demo) {
  if (!(await users.findOne({ email: u.email }))) {
    // Admin cannot be chosen at sign-up, so it signs up as a user and is promoted below
    const { name, email, password, district, farmName } = u;
    await auth.api.signUpEmail({ body: { name, email, password, district, phone: "01711000000", address: "Demo address", role: u.role === "operator" ? "operator" : "user", ...(farmName && { farmName }) } });
  }
  await users.updateOne({ email: u.email }, { $set: { role: u.role, isVerified: Boolean(u.verified) } });
  console.log("Ready:", u.email);
}
await client.close();
process.exit(0);
