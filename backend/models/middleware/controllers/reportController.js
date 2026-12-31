
const Admin = require("../models/Admin");
const Technician = require("../models/Technician");
const Customer = require("../models/Customer");
const CallLog = require("../models/CallLog");
const Complaint = require("../models/Complaint");
const Service = require("../models/Service");
const Feedback = require("../models/Feedback");
const Assignment = require("../models/Assignment");

// Admin: View Reports
const getReports = async (req, res) => {
    try {
        const totalAdmins = await Admin.countDocuments();
        const totalTechnicians = await Technician.countDocuments();
        const totalCustomers = await Customer.countDocuments();
        const totalCalls = await CallLog.countDocuments();
        const totalComplaints = await Complaint.countDocuments();
        const totalServices = await Service.countDocuments();
        const totalFeedbacks = await Feedback.countDocuments();
        const totalAssignments = await Assignment.countDocuments();

        // Call Status Report
        const pendingCalls = await CallLog.countDocuments({
            status: "Pending"
        });

        const inProgressCalls = await CallLog.countDocuments({
            status: "In Progress"
        });

        const completedCalls = await CallLog.countDocuments({
            status: "Completed"
        });

        // Complaint Status Report
        const openComplaints = await Complaint.countDocuments({
            status: "Open"
        });

        const resolvedComplaints = await Complaint.countDocuments({
            status: "Resolved"
        });

        res.status(200).json({
            success: true,
            message: "Reports Generated Successfully",
            data: {
                totals: {
                    totalAdmins,
                    totalTechnicians,
                    totalCustomers,
                    totalCalls,
                    totalComplaints,
                    totalServices,
                    totalFeedbacks,
                    totalAssignments
                },
                callReports: {
                    pendingCalls,
                    inProgressCalls,
                    completedCalls
                },
                complaintReports: {
                    openComplaints,
                    resolvedComplaints
                }
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getReports };
