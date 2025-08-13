const express = require("express");
const router = express.Router();
const db = require("../db");

// POST /api/orders
router.post("/", (req, res) => {
  const { name, phone, amount, paymentMethod, items } = req.body;

  console.log("Incoming order request:", req.body);

  // Basic validations
  if (!name || !phone || !amount || !paymentMethod) {
    return res
      .status(400)
      .json({ success: false, error: "Missing required fields" });
  }

  if (!items || items.length === 0) {
    return res.status(400).json({ success: false, error: "No items in order" });
  }

  const totalAmount = parseFloat(amount);
  if (isNaN(totalAmount) || totalAmount <= 0) {
    return res.status(400).json({ success: false, error: "Invalid amount" });
  }

  // Check if customer exists
  db.query(
    "SELECT CustomerID FROM Customer WHERE Name = ? AND Phone = ?",
    [name, phone],
    (err, existingCustomer) => {
      if (err) {
        console.error("Customer lookup failed:", err);
        return res
          .status(500)
          .json({ success: false, error: err.sqlMessage || err.message });
      }

      const insertOrder = (customerId) => {
        // Insert order
        db.query(
          "INSERT INTO Orders (CustomerID, Amount, PaymentMethod) VALUES (?, ?, ?)",
          [customerId, totalAmount, paymentMethod],
          (err, orderResult) => {
            if (err) {
              console.error("Order insertion failed:", err);
              return res
                .status(500)
                .json({ success: false, error: err.sqlMessage || err.message });
            }

            const orderId = orderResult.insertId;
            let itemsProcessed = 0;

            if (items.length === 0) return res.json({ success: true, orderId });

            // Insert each item
            items.forEach((item) => {
              if (!item.MenuItemID || !item.quantity || item.quantity <= 0) {
                return res
                  .status(400)
                  .json({ success: false, error: "Invalid item in order" });
              }

              // Check if menu item exists
              db.query(
                "SELECT MenuItemID FROM MenuItem WHERE MenuItemID = ?",
                [item.MenuItemID],
                (err, menuItem) => {
                  if (err) {
                    console.error("MenuItem check failed:", err);
                    return res
                      .status(500)
                      .json({
                        success: false,
                        error: err.sqlMessage || err.message,
                      });
                  }

                  if (menuItem.length === 0) {
                    return res
                      .status(400)
                      .json({
                        success: false,
                        error: `Menu item ID ${item.MenuItemID} does not exist`,
                      });
                  }

                  // Insert into OrderItem
                  db.query(
                    "INSERT INTO OrderItem (OrderID, MenuItemID, Quantity) VALUES (?, ?, ?)",
                    [orderId, item.MenuItemID, item.quantity],
                    (err) => {
                      if (err) {
                        console.error("OrderItem insertion failed:", err);
                        return res
                          .status(500)
                          .json({
                            success: false,
                            error: err.sqlMessage || err.message,
                          });
                      }

                      itemsProcessed++;
                      if (itemsProcessed === items.length) {
                        res.json({ success: true, orderId });
                      }
                    }
                  );
                }
              );
            });
          }
        );
      };

      if (existingCustomer.length > 0) {
        insertOrder(existingCustomer[0].CustomerID);
      } else {
        // Insert new customer
        db.query(
          "INSERT INTO Customer (Name, Phone, Email, Password) VALUES (?, ?, ?, ?)",
          [
            name,
            phone,
            `${name.replace(/\s/g, "").toLowerCase()}@example.com`,
            "12345",
          ],
          (err, newCustomer) => {
            if (err) {
              console.error("Customer insertion failed:", err);
              return res
                .status(500)
                .json({ success: false, error: err.sqlMessage || err.message });
            }
            insertOrder(newCustomer.insertId);
          }
        );
      }
    }
  );
});

module.exports = router;
