
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getusers,
    getMyDetails
} = require("../controller/userController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizedrole = require("../middleware/roleMiddleware");

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get(
    "/getusers",
    authMiddleware,
    authorizedrole("user"),
    getusers
);
router.get(
    "/mydetails",
    authMiddleware,
    getMyDetails
);


module.exports = router;
