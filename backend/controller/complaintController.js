
const Complaint = require("../models/complaint");


// SUBMIT COMPLAINT

const submitComplaint = async (req, res) => {
    try {
        const { title, description, category, location, email } = req.body;

        const data = new Complaint({
            title,
            description,
            category,
            location,
            email,
            status: "Pending"
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Complaint submitted successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error storing complaint",
            data: error.message
        });
    }
};


// GET MY COMPLAINTS

const getMyComplaints = async (req, res) => {
    try {
        const { email } = req.query;

        const complaints = await Complaint.find({
            email: email
        });

        res.status(200).json({
            success: true,
            message: "Complaints fetched successfully",
            data: complaints
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching complaints",
            data: error.message
        });
    }
};


// GET ALL COMPLAINTS

const getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find();

        res.status(200).json({
            success: true,
            message: "All complaints fetched successfully",
            data: complaints
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching complaints",
            data: error.message
        });
    }
};


module.exports = {
    submitComplaint,
    getMyComplaints,
    getAllComplaints
};
