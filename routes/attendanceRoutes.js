const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

// PRIVATE ROUTE
router.get("/", auth, (req, res) => {
    res.json({
        msg: "Attendance data (private)",
        user: req.user
    });
});

module.exports = router;