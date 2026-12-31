const adminRoutes = require("./routes/adminRoutes");
const technicianRoutes = require("./routes/technicianRoutes");
const customerRoutes = require("./routes/customerRoutes");
const callRoutes = require("./routes/callRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const reportRoutes = require("./routes/reportRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Import Routes
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/technicians", technicianRoutes);
app.use("/api/calls", callRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/feedbacks", feedbackRoutes);
app.use("/api/reports", reportRoutes);
// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to CallLog Management System");
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Server Start
const startServer = async () => {
    try {
        await connectDB();

        app.listen(process.env.PORT || 5000, () => {
            console.log(`Server running on port ${process.env.PORT || 5000}`);
        });
    } catch (error) {
        console.log("Server Error:", error.message);
    }
};

startServer();
