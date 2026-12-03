
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const dotenv= require("dotenv");
dotenv.config();

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        const data = new User({
            name,
            email,
            password,
            age
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Registration successful",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error storing data",
            data: error.message
        });
    }
};


// LOGIN FUNCTION

const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        console.log("Login Email:", email);

        const user = await User.findOne({
            email: email
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Email not found"
            });
        }

        if (user.password !== password) {
            return res.status(400).json({
                success: false,
                message: "Incorrect password"
            });
        }
        const token = jwt.sign (
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES
            }
        )

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: user,
            token: token
        });

    } catch (error) {
        next(error);
    }
};
const getusers = async (req, res) => {
    try {
        const data = await User.find().select("-password");

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching users"
        });
    }
};
// GET LOGGED-IN USER PROFILE

const getMyDetails = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            data: user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching profile",
            data: error.message
        });
    }
};


module.exports = { registerUser, loginUser , getusers, getMyDetails}; 
