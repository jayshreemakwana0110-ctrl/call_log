
const mongoose = require("mongoose");
const Customer = require("../models/Customer");

const customers = [
  {
    name: "Priya Shah",
    email: "priya@gmail.com",
    password: "$2b$10$exampleHashedPassword",
    phone: "9876501234",
    address: "Surendranagar",
    city: "Surendranagar",
    status: "Active"
  },
  {
    name: "Neha Patel",
    email: "neha@gmail.com",
    password: "$2b$10$exampleHashedPassword",
    phone: "9876501235",
    address: "Rajkot",
    city: "Rajkot",
    status: "Active"
  },
  {
    name: "Ravi Kumar",
    email: "ravi@gmail.com",
    password: "$2b$10$exampleHashedPassword",
    phone: "9876501236",
    address: "Ahmedabad",
    city: "Ahmedabad",
    status: "Active"
  }
];

async function seedCustomers() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/CallLogsDB");
    console.log("MongoDB Connected");

    await Customer.deleteMany({});
    await Customer.insertMany(customers);

    console.log("Customer Seeder Run Successfully!");
  } catch (error) {
    console.log("Seeder Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seedCustomers();
