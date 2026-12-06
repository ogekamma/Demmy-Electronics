require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("../models/Admin");

const seedAdmin = async () => {
  try {
    console.log("Connecting to:", process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected. DB name:", mongoose.connection.name);

    const exists = await Admin.findOne({ email: "admin@shop.com" });
    if (exists) {
      console.log("Admin already exists:", exists);
      process.exit();
    }

    const admin = await Admin.create({
      name: "Super Admin",
      email: "admin@shop.com",
      password: "ademola123",
    });

    console.log("Admin created successfully:", admin);
    process.exit();
  } catch (error) {
    console.error("SEED ERROR:", error);
    process.exit(1);
  }
};

seedAdmin();
