import express from "express";
import db from "../db.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM CUSTOMER");
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM CUSTOMER WHERE customer_id = ?", [req.params.id]);
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  const { first_name, last_name, email, phone, address } = req.body;
  await db.query(
    "INSERT INTO CUSTOMER (first_name, last_name, email, phone, address) VALUES (?, ?, ?, ?, ?)",
    [first_name, last_name, email, phone, address]
  );
  res.status(201).json({ message: "Customer created" });
});

router.put("/:id", async (req, res) => {
  const { first_name, last_name, email, phone, address } = req.body;
  await db.query(
    "UPDATE CUSTOMER SET first_name=?, last_name=?, email=?, phone=?, address=? WHERE customer_id=?",
    [first_name, last_name, email, phone, address, req.params.id]
  );
  res.json({ message: "Customer updated" });
});

router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM CUSTOMER WHERE customer_id=?", [req.params.id]);
  res.json({ message: "Customer deleted" });
});

export default router;
