
const express = require("express");
const router = express.Router();

const {
    submitComplaint,
    getMyComplaints,
    getAllComplaints
} = require("../controller/complaintController");


router.post("/submit", submitComplaint);

router.get("/mycomplaints", getMyComplaints);

router.get("/all", getAllComplaints);


module.exports = router;
