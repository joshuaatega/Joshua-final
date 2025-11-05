import express from "express";
import db from "../db.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM ORDER_ITEM");
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM ORDER_ITEM WHERE order_item_id = ?", [req.params.id]);
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  const { order_id, shoe_id, quantity, price, size } = req.body;
  await db.query(
    "INSERT INTO ORDER_ITEM (order_id, shoe_id, quantity, price, size) VALUES (?, ?, ?, ?, ?)",
    [order_id, shoe_id, quantity, price, size]
  );
  res.status(201).json({ message: "Order item created" });
});

router.put("/:id", async (req, res) => {
  const { quantity, price, size } = req.body;
  await db.query(
    "UPDATE ORDER_ITEM SET quantity=?, price=?, size=? WHERE order_item_id=?",
    [quantity, price, size, req.params.id]
  );
  res.json({ message: "Order item updated" });
});

router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM ORDER_ITEM WHERE order_item_id=?", [req.params.id]);
  res.json({ message: "Order item deleted" });
});

export default router;
