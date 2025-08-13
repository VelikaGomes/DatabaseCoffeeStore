const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  const sql = "SELECT * FROM MenuItem";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching menu:", err);
      res.status(500).json({ error: "Internal Server Error" });
    } else {
      res.json(result);
    }
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM MenuItem WHERE MenuItemID = ?", [id], (err, result) => {
    if (err) {
      console.error("Error fetching item:", err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
    if (result.length === 0) {
      return res.status(404).json({ error: "Item not found" });
    }
    res.json(result[0]);
  });
});


router.put("/:id", (req, res) => {
  const { Name, Description, Price, Category } = req.body;
  const { id } = req.params;
  db.query(
    "UPDATE MenuItem SET Name = ?, Description = ?, Price = ?, Category = ? WHERE MenuItemID = ?",
    [Name, Description, Price, Category, id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send({ success: true });
    }
  );
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM MenuItem WHERE MenuItemID = ?", [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ success: true });
  });
});

router.delete('/:id', (req, res) => {
  const menuItemId = req.params.id;
  const sql = 'DELETE FROM MenuItem WHERE MenuItemID = ?';

  db.query(sql, [menuItemId], (err, result) => {
    if (err) {
      console.error('Error deleting menu item:', err);
      res.status(500).json({ error: 'Failed to delete menu item' });
    } else {
      res.json({ message: 'Menu item deleted successfully' });
    }
  });
});

router.post("/", (req, res) => {
  const { Name, Description, Price, Category } = req.body;
  db.query(
    "INSERT INTO MenuItem (Name, Description, Price, Category) VALUES (?, ?, ?, ?)",
    [Name, Description, Price, Category],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send({ success: true, id: result.insertId });
    }
  );
});

module.exports = router;
