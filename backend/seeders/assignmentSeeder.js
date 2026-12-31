
const mongoose = require("mongoose");
const Assignment = require("../models/Assignment");

const assignments = [
  {
    assignmentId: "ASN001",
    callId: "CALL001",
    customerEmail: "priya@gmail.com",
    technicianEmail: "rahul@gmail.com",
    serviceId: "SER003",
    assignedDate: "2026-12-28",
    status: "Assigned"
  },
  {
    assignmentId: "ASN002",
    callId: "CALL002",
    customerEmail: "neha@gmail.com",
    technicianEmail: "amit@gmail.com",
    serviceId: "SER002",
    assignedDate: "2026-12-27",
    status: "Completed"
  },
  {
    assignmentId: "ASN003",
    callId: "CALL003",
    customerEmail: "ravi@gmail.com",
    technicianEmail: "karan@gmail.com",
    serviceId: "SER001",
    assignedDate: "2026-12-26",
    status: "In Progress"
  }
];

async function seedAssignments() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/CallLogsDB");

    console.log("MongoDB Connected");

    await Assignment.deleteMany({});
    await Assignment.insertMany(assignments);

    console.log("Assignment Seeder Run Successfully!");
  } catch (error) {
    console.log("Seeder Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seedAssignments();
