
const express = require("express");
const cors = require("cors");



const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");
connectDB();

const userRoutes = require("./routes/userRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();




app.use(cors());
app.use(express.json());


app.use("/api/user", userRoutes);
app.use("/api/complaint", complaintRoutes);
app.use(errorMiddleware);

app.get("/api/get", (req, res) => {
    res.json({
        message: "Backend connected successfully",
        status: 200,
        data: "Hello from Backend"
    });
});

app.listen(5002, () => {
    console.log("Server is running on port 5002");
});
