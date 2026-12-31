
const mongoose = require("mongoose");
const Service = require("../models/Service");

const services = [
  {
    serviceId: "SER001",
    serviceName: "Hardware Repair",
    description: "Computer and laptop hardware repair",
    price: 500,
    duration: "2 Hours",
    status: "Active"
  },
  {
    serviceId: "SER002",
    serviceName: "Software Installation",
    description: "Software installation and configuration",
    price: 300,
    duration: "1 Hour",
    status: "Active"
  },
  {
    serviceId: "SER003",
    serviceName: "Network Support",
    description: "Internet and network troubleshooting",
    price: 400,
    duration: "2 Hours",
    status: "Active"
  },
  {
    serviceId: "SER004",
    serviceName: "Computer Maintenance",
    description: "Regular computer maintenance service",
    price: 600,
    duration: "3 Hours",
    status: "Active"
  }
];

async function seedServices() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/CallLogsDB");

    console.log("MongoDB Connected");

    await Service.deleteMany({});
    await Service.insertMany(services);

    console.log("Service Seeder Run Successfully!");
  } catch (error) {
    console.log("Seeder Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seedServices();
