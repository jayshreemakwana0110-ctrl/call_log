
const CallLog = require("../models/CallLog");
const Customer = require("../models/Customer");
const Assignment = require("../models/Assignment");

// Generate Call ID
const generateCallId = () => {
    return "CALL" + Date.now();
};

// Admin: Add Call
const addCall = async (req, res) => {
    try {
        const {
            customerEmail,
            customerName,
            phone,
            callType,
            subject,
            description,
            priority,
            status,
            callDate
        } = req.body;

        const call = await CallLog.create({
            callId: generateCallId(),
            customerEmail,
            customerName,
            phone,
            callType,
            subject,
            description,
            priority,
            status: status || "Pending",
            callDate
        });

        res.status(201).json({
            success: true,
            message: "Call Added Successfully",
            data: call
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: View All Calls
const getAllCalls = async (req, res) => {
    try {
        const calls = await CallLog.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: calls
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: View Single Call
const getCallById = async (req, res) => {
    try {
        const call = await CallLog.findById(req.params.id);

        if (!call) {
            return res.status(404).json({
                success: false,
                message: "Call Not Found"
            });
        }

        res.status(200).json({
            success: true,
            data: call
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Update Call
const updateCall = async (req, res) => {
    try {
        const call = await CallLog.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!call) {
            return res.status(404).json({
                success: false,
                message: "Call Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Call Updated Successfully",
            data: call
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Delete Call
const deleteCall = async (req, res) => {
    try {
        const call = await CallLog.findByIdAndDelete(req.params.id);

        if (!call) {
            return res.status(404).json({
                success: false,
                message: "Call Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Call Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Customer: Create Own Call
const createMyCall = async (req, res) => {
    try {
        const customer = await Customer.findById(req.user.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer Not Found"
            });
        }

        const { callType, subject, description, priority } = req.body;

        const call = await CallLog.create({
            callId: generateCallId(),
            customerEmail: customer.email,
            customerName: customer.name,
            phone: customer.phone,
            callType,
            subject,
            description,
            priority: priority || "Medium",
            status: "Pending"
        });

        res.status(201).json({
            success: true,
            message: "Call Created Successfully",
            data: call
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Customer: View Own Calls
const getMyCalls = async (req, res) => {
    try {
        const calls = await CallLog.find({
            customerEmail: req.user.email
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: calls
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Technician: View Assigned Calls
const getAssignedCalls = async (req, res) => {
    try {
        const assignments = await Assignment.find({
            technicianEmail: req.user.email
        });

        const callIds = assignments.map(item => item.callId);

        const calls = await CallLog.find({
            callId: { $in: callIds }
        });

        res.status(200).json({
            success: true,
            data: calls
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Technician: Update Assigned Call Status
const updateAssignedCallStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Pending", "In Progress", "Completed"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Call Status"
            });
        }

        const call = await CallLog.findById(req.params.id);

        if (!call) {
            return res.status(404).json({
                success: false,
                message: "Call Not Found"
            });
        }

        const assignment = await Assignment.findOne({
            callId: call.callId,
            technicianEmail: req.user.email
        });

        if (!assignment) {
            return res.status(403).json({
                success: false,
                message: "This Call Is Not Assigned To You"
            });
        }

        call.status = status;
        await call.save();

        res.status(200).json({
            success: true,
            message: "Call Status Updated Successfully",
            data: call
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addCall,
    getAllCalls,
    getCallById,
    updateCall,
    deleteCall,
    createMyCall,
    getMyCalls,
    getAssignedCalls,
    updateAssignedCallStatus
};
