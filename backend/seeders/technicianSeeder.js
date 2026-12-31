
const mongoose = require("mongoose");
const Technician = require("../models/Technician");

const technicians = [
  {
    name: "Rahul Patel",
    email: "rahul@gmail.com",
    password: "$2b$10$exampleHashedPassword",
    phone: "9876543212",
    specialization: "Hardware",
    experience: 3,
    status: "Active"
  },
  {
    name: "Amit Shah",
    email: "amit@gmail.com",
    password: "$2b$10$exampleHashedPassword",
    phone: "9876543213",
    specialization: "Software",
    experience: 2,
    status: "Active"
  },
  {
    name: "Karan Mehta",
    email: "karan@gmail.com",
    password: "$2b$10$exampleHashedPassword",
    phone: "9876543214",
    specialization: "Network",
    experience: 4,
    status: "Active"
  }
];

const seedTechnicians = async () => {
  try {
    await Technician.deleteMany();

    await Technician.insertMany(technicians);

    console.log("Technicians inserted successfully!");

  } catch (error) {
    console.log(error);
  }
};

module.exports = seedTechnicians;
