
const mongoose = require("mongoose");
const Feedback = require("../models/Feedback");

const feedbacks = [
  {
    feedbackId: "FDB001",
    customerEmail: "priya@gmail.com",
    customerName: "Priya Shah",
    technicianEmail: "rahul@gmail.com",
    rating: 5,
    comment: "Excellent service and quick response",
    feedbackDate: "2026-12-28"
  },
  {
    feedbackId: "FDB002",
    customerEmail: "neha@gmail.com",
    customerName: "Neha Patel",
    technicianEmail: "amit@gmail.com",
    rating: 4,
    comment: "Good technical support",
    feedbackDate: "2026-12-27"
  },
  {
    feedbackId: "FDB003",
    customerEmail: "ravi@gmail.com",
    customerName: "Ravi Kumar",
    technicianEmail: "karan@gmail.com",
    rating: 3,
    comment: "Service was satisfactory",
    feedbackDate: "2026-12-26"
  }
];

async function seedFeedbacks() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/CallLogsDB");

    console.log("MongoDB Connected");

    await Feedback.deleteMany({});
    await Feedback.insertMany(feedbacks);

    console.log("Feedback Seeder Run Successfully!");
  } catch (error) {
    console.log("Seeder Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seedFeedbacks();
