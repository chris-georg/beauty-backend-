const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Admin = require("./models/Admin");
require("dotenv").config({ path: __dirname + "/.env" });

async function createAdmin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected for admin creation");

    const hashedPassword = await bcrypt.hash("admin123", 10); // 10 salt rounds
    await Admin.create({ username: "admin", password: hashedPassword });
    console.log("✅ Admin created with hashed password!");
    process.exit(0); // exit after creation
  } catch (err) {
    console.error("Error creating admin:", err);
    process.exit(1);
  }
}

createAdmin();
