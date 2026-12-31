
const Assignment = require("../models/Assignment");
const CallLog = require("../models/CallLog");
const Technician = require("../models/Technician");

// Admin: Assign Call to Technician
const assignCall = async (req, res) => {
    try {
        const { callId, technicianEmail, serviceId } = req.body;

        if (!callId || !technicianEmail || !serviceId) {
            return res.status(400).json({
                success: false,
                message: "Please Enter All Required Fields"
            });
        }

        const call = await CallLog.findOne({ callId });

        if (!call) {
            return res.status(404).json({
                success: false,
                message: "Call Not Found"
            });
        }

        const technician = await Technician.findOne({
            email: technicianEmail,
            status: "Active"
        });

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Active Technician Not Found"
            });
        }

        const existingAssignment = await Assignment.findOne({ callId });

        if (existingAssignment) {
            return res.status(400).json({
                success: false,
                message: "This Call Is Already Assigned"
            });
        }

        const assignment = await Assignment.create({
            assignmentId: "ASN" + Date.now(),
            callId,
            customerEmail: call.customerEmail,
            technicianEmail,
            serviceId,
            status: "Assigned"
        });

        res.status(201).json({
            success: true,
            message: "Call Assigned Successfully",
            data: assignment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: View All Assignments
const getAllAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: assignments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: View Single Assignment
const getAssignmentById = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).json({
                success: false,
                message: "Assignment Not Found"
            });
        }

        res.status(200).json({
            success: true,
            data: assignment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Update Assignment
const updateAssignment = async (req, res) => {
    try {
        const assignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!assignment) {
            return res.status(404).json({
                success: false,
                message: "Assignment Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Assignment Updated Successfully",
            data: assignment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Delete Assignment
const deleteAssignment = async (req, res) => {
    try {
        const assignment = await Assignment.findByIdAndDelete(req.params.id);

        if (!assignment) {
            return res.status(404).json({
                success: false,
                message: "Assignment Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Assignment Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    assignCall,
    getAllAssignments,
    getAssignmentById,
    updateAssignment,
    deleteAssignment
};
