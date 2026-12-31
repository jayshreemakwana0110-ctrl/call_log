
const Admin = require("../models/Admin");
const Technician = require("../models/Technician");
const Customer = require("../models/Customer");
const CallLog = require("../models/CallLog");
const Complaint = require("../models/Complaint");
const Service = require("../models/Service");
const Feedback = require("../models/Feedback");
const Assignment = require("../models/Assignment");

// ================= DASHBOARD =================

const getDashboard = async (req, res) => {
    try {
        const totalTechnicians = await Technician.countDocuments();
        const totalCustomers = await Customer.countDocuments();
        const totalCalls = await CallLog.countDocuments();
        const totalComplaints = await Complaint.countDocuments();
        const totalServices = await Service.countDocuments();
        const totalFeedbacks = await Feedback.countDocuments();
        const totalAssignments = await Assignment.countDocuments();

        res.status(200).json({
            success: true,
            dashboard: {
                totalTechnicians,
                totalCustomers,
                totalCalls,
                totalComplaints,
                totalServices,
                totalFeedbacks,
                totalAssignments
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= VIEW PROFILE =================

const getProfile = async (req, res) => {
    try {
        const admin = await Admin.findById(req.user.id)
            .select("-password");

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        res.status(200).json({
            success: true,
            admin
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= UPDATE PROFILE =================

const updateProfile = async (req, res) => {
    try {
        const { name, phone } = req.body;

        const admin = await Admin.findByIdAndUpdate(
            req.user.id,
            { name, phone },
            { new: true, runValidators: true }
        ).select("-password");

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile Updated Successfully",
            admin
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getDashboard,
    getProfile,
    updateProfile
};
