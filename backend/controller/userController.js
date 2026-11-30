
const User = require("../models/user");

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

const loginUser = async (req, res) => {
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

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: user
        });

    } catch (error) {
        console.log("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Login error",
            data: error.message
        });
    }
};


module.exports = { registerUser, loginUser };
