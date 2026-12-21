import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";

try {
  await mongoose.connect(process.env.MONGO_URI);
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
    throw new Error("Set ADMIN_NAME, ADMIN_EMAIL and an ADMIN_PASSWORD of at least 8 characters in server/.env");
  }
  const email = ADMIN_EMAIL.toLowerCase().trim();
  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log("An admin with this email already exists. No changes made.");
  } else {
    const password = await bcrypt.hash(ADMIN_PASSWORD, 12);
    await Admin.create({ name: ADMIN_NAME, email, password, role: "admin" });
    console.log(`Admin created for ${email}. Keep the password private.`);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
