
const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    assignmentId: {
      type: String,
      required: true,
      unique: true
    },
    callId: {
      type: String,
      required: true
    },
    customerEmail: {
      type: String,
      required: true
    },
    technicianEmail: {
      type: String,
      required: true
    },
    serviceId: {
      type: String,
      required: true
    },
    assignedDate: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ["Assigned", "Completed", "In Progress"],
      default: "Assigned"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assignment", assignmentSchema);
