
const Complaint = require("../models/Complaint");
const Customer = require("../models/Customer");

// Generate Complaint ID
const generateComplaintId = () => {
    return "COMP" + Date.now();
};

// Admin: Add Complaint
const addComplaint = async (req, res) => {
    try {
        const {
            customerEmail,
            customerName,
            title,
            description,
            priority,
            status
        } = req.body;

        const complaint = await Complaint.create({
            complaintId: generateComplaintId(),
            customerEmail,
            customerName,
            title,
            description,
            priority: priority || "Medium",
            status: status || "Open"
        });

        res.status(201).json({
            success: true,
            message: "Complaint Added Successfully",
            data: complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: View All Complaints
const getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: complaints
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: View Single Complaint
const getComplaintById = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint Not Found"
            });
        }

        res.status(200).json({
            success: true,
            data: complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Update Complaint
const updateComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Complaint Updated Successfully",
            data: complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Delete Complaint
const deleteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findByIdAndDelete(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Complaint Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Customer: Add Own Complaint
const createMyComplaint = async (req, res) => {
    try {
        const customer = await Customer.findById(req.user.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer Not Found"
            });
        }

        const { title, description, priority } = req.body;

        const complaint = await Complaint.create({
            complaintId: generateComplaintId(),
            customerEmail: customer.email,
            customerName: customer.name,
            title,
            description,
            priority: priority || "Medium",
            status: "Open"
        });

        res.status(201).json({
            success: true,
            message: "Complaint Created Successfully",
            data: complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Customer: View Own Complaints
const getMyComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            customerEmail: req.user.email
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: complaints
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Customer: Update Own Complaint
const updateMyComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findOneAndUpdate(
            {
                _id: req.params.id,
                customerEmail: req.user.email
            },
            {
                title: req.body.title,
                description: req.body.description,
                priority: req.body.priority
            },
            { new: true, runValidators: true }
        );

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Complaint Updated Successfully",
            data: complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addComplaint,
    getAllComplaints,
    getComplaintById,
    updateComplaint,
    deleteComplaint,
    createMyComplaint,
    getMyComplaints,
    updateMyComplaint
};
