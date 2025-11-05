import express from "express";
import db from "../db.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM `ORDER`");
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM `ORDER` WHERE order_id = ?", [req.params.id]);
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  const { customer_id, order_date, status, total_amount } = req.body;
  await db.query(
    "INSERT INTO `ORDER` (customer_id, order_date, status, total_amount) VALUES (?, ?, ?, ?)",
    [customer_id, order_date, status, total_amount]
  );
  res.status(201).json({ message: "Order created" });
});

router.put("/:id", async (req, res) => {
  const { status, total_amount } = req.body;
  await db.query(
    "UPDATE `ORDER` SET status=?, total_amount=? WHERE order_id=?",
    [status, total_amount, req.params.id]
  );
  res.json({ message: "Order updated" });
});

router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM `ORDER` WHERE order_id=?", [req.params.id]);
  res.json({ message: "Order deleted" });
});

export default router;