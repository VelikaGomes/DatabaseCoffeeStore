const express = require("express");
const router = express.Router();
const db = require("../db");


router.post("/", (req, res) => {
  const { Name, Email, Phone, Password, Role = 'Customer' } = req.body; // <-- default to Customer
  const sql =
    "INSERT INTO Customer (Name, Email, Phone, Password, Role) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [Name, Email, Phone, Password, Role], (err, result) => {
    if (err) {
      console.error("Error inserting customer:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res
      .status(201)
      .json({ message: `${Role} added`, customerId: result.insertId });
  });
});


router.get("/order-summary", (req, res) => {
  const sql = "SELECT * FROM customer_order_summary";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching order summary:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

router.get("/search/:name", (req, res) => {
  const name = req.params.name;
  const sql = "SELECT * FROM Customer WHERE LOWER(Name) = LOWER(?)";

  db.query(sql, [name], (err, result) => {
    if (err) {
      console.error("Error fetching customer by name:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      if (result.length > 0) {
        res.json(result[0]); 
      } else {
        res.status(404).json({ error: "Customer not found" });
      }
    }
  });
});

module.exports = router;
