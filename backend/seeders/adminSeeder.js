
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("../models/Admin");

const admins = [
  {
    name: "System Admin",
    email: "admin@gmail.com",
    password: "Admin123",
    phone: "9876543210",
    status: "Active"
  },
  {
    name: "Super Admin",
    email: "superadmin@gmail.com",
    password: "Admin123",
    phone: "9876543211",
    status: "Active"
  }
];

const seedAdmins = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    for (const admin of admins) {
      const hashedPassword = await bcrypt.hash(admin.password, 10);

      await Admin.findOneAndUpdate(
        { email: admin.email },
        {
          $setOnInsert: {
            name: admin.name,
            email: admin.email,
            password: hashedPassword,
            phone: admin.phone,
            status: admin.status
          }
        },
        { upsert: true, new: true }
      );
    }

    console.log("Admin Seeder Completed Successfully");
    console.log("2 Admin Users Processed");

    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.log("Seeder Error:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedAdmins();
