
const mongoose = require("mongoose");
const CallLog = require("../models/CallLog");

const callLogs = [
  {
    callId: "CALL001",
    customerEmail: "priya@gmail.com",
    customerName: "Priya Shah",
    phone: "9876501234",
    callType: "Incoming",
    subject: "Internet Not Working",
    description: "Internet connection problem",
    priority: "High",
    status: "Pending",
    callDate: "2026-12-28"
  },
  {
    callId: "CALL002",
    customerEmail: "neha@gmail.com",
    customerName: "Neha Patel",
    phone: "9876501235",
    callType: "Outgoing",
    subject: "Software Installation",
    description: "Need software installation support",
    priority: "Medium",
    status: "Completed",
    callDate: "2026-12-27"
  },
  {
    callId: "CALL003",
    customerEmail: "ravi@gmail.com",
    customerName: "Ravi Kumar",
    phone: "9876501236",
    callType: "Incoming",
    subject: "Computer Not Starting",
    description: "Computer power issue",
    priority: "High",
    status: "In Progress",
    callDate: "2026-12-26"
  }
];

async function seedCallLogs() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/CallLogsDB");

    console.log("MongoDB Connected");

    await CallLog.deleteMany({});
    await CallLog.insertMany(callLogs);

    console.log("CallLog Seeder Run Successfully!");
  } catch (error) {
    console.log("Seeder Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seedCallLogs();
