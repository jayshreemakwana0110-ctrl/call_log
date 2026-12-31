
const mongoose = require("mongoose");
const Complaint = require("../models/Complaint");

const complaints = [
  {
    complaintId: "COMP001",
    customerEmail: "priya@gmail.com",
    customerName: "Priya Shah",
    title: "Internet Connection Problem",
    description: "Internet is not working properly",
    priority: "High",
    status: "Open",
    complaintDate: "2026-12-28"
  },
  {
    complaintId: "COMP002",
    customerEmail: "neha@gmail.com",
    customerName: "Neha Patel",
    title: "Software Error",
    description: "Software showing an unexpected error",
    priority: "Medium",
    status: "In Progress",
    complaintDate: "2026-12-27"
  },
  {
    complaintId: "COMP003",
    customerEmail: "ravi@gmail.com",
    customerName: "Ravi Kumar",
    title: "Service Delay",
    description: "Technician service is delayed",
    priority: "Low",
    status: "Resolved",
    complaintDate: "2026-12-26"
  }
];

async function seedComplaints() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/CallLogsDB");

    console.log("MongoDB Connected");

    await Complaint.deleteMany({});
    await Complaint.insertMany(complaints);

    console.log("Complaint Seeder Run Successfully!");
  } catch (error) {
    console.log("Seeder Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seedComplaints();
