const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { customerId, menuItemId, rating, comment } = req.body;

  const sql = "CALL AddReview(?, ?, ?, ?)";
  db.query(sql, [customerId, menuItemId, rating, comment], (err, result) => {
    if (err) {
      console.error("Error calling AddReview procedure:", err);
      return res.status(500).json({ success: false, message: "Error adding review" });
    }
    res.json({ success: true });
  });
});

module.exports = router;
