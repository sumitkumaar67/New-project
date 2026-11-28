import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/db.js";
import User from "../src/models/users.js";

const seedAdmin = async () => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set.");
  }

  await connectDB();

  const existingAdmin = await User.findOne({ email: ADMIN_EMAIL });

  if (existingAdmin) {
    console.log("Admin already exists.");
  } else {
    await User.create({
      name: "Admin",
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      role: "admin",
      exam: "None",
      isApproved: true,
    });

    console.log("Admin created.");
  }

  await mongoose.connection.close();
};

seedAdmin().catch(async (error) => {
  console.error(error.message);
  await mongoose.connection.close();
  process.exit(1);
});