
const express = require("express");
const cors = require("cors");



const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");
connectDB();

const userRoutes = require("./routes/userRoutes");

const app = express();




app.use(cors());
app.use(express.json());


app.use("/api/user", userRoutes);

app.get("/api/get", (req, res) => {
    res.json({
        message: "Backend connected successfully",
        status: 200,
        data: "Hello from Backend"
    });
});

app.listen(5001, () => {
    console.log("Server is running on port 5001");
});
