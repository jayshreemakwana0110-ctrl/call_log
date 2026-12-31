
const Feedback = require("../models/Feedback");
const Customer = require("../models/Customer");

// Generate Feedback ID
const generateFeedbackId = () => {
    return "FDB" + Date.now();
};

// Customer: Add Feedback
const addFeedback = async (req, res) => {
    try {
        const customer = await Customer.findById(req.user.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer Not Found"
            });
        }

        const { technicianEmail, rating, comment } = req.body;

        const feedback = await Feedback.create({
            feedbackId: generateFeedbackId(),
            customerEmail: customer.email,
            customerName: customer.name,
            technicianEmail,
            rating,
            comment
        });

        res.status(201).json({
            success: true,
            message: "Feedback Added Successfully",
            data: feedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: View All Feedback
const getAllFeedback = async (req, res) => {
    try {
        const feedbacks = await Feedback.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: feedbacks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Customer: View Own Feedback
const getMyFeedback = async (req, res) => {
    try {
        const feedbacks = await Feedback.find({
            customerEmail: req.user.email
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: feedbacks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addFeedback,
    getAllFeedback,
    getMyFeedback
};
