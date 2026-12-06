require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("../models/Admin");

const check = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const admins = await Admin.find();
  console.log("Admins in DB:", admins);
  process.exit();
};

check();
