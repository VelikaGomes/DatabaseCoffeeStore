const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/daily-sales", (req, res) => {
  const sql = "SELECT * FROM DailySalesReportTable ORDER BY SaleDate DESC";

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching daily sales report:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});

router.get("/review-report", (req, res) => {
  const sql = "SELECT * FROM customer_review_view";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching review report:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});

router.get("/customer-order-summary", (req, res) => {
  const sql = "SELECT * FROM customer_order_summary";

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching customer order summary:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});



router.get("/order-details", (req, res) => {
  const sql = "SELECT * FROM order_details_view";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching order details:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});


module.exports = router;
