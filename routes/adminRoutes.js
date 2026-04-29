const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// admin-only route
router.get("/dashboard", auth, role("admin"), (req, res) => {
    res.json({ msg: "Welcome Admin 👑" });
});

module.exports = router;