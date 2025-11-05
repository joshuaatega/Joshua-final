import express from "express";
import db from "../db.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM SHOE");
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM SHOE WHERE shoe_id = ?", [req.params.id]);
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  const { model_name, brand, price, stock_quantity, category_id, color, gender, material } = req.body;
  await db.query(
    "INSERT INTO SHOE (model_name, brand, price, stock_quantity, category_id, color, gender, material) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [model_name, brand, price, stock_quantity, category_id, color, gender, material]
  );
  res.status(201).json({ message: "Shoe added" });
});

router.put("/:id", async (req, res) => {
  const { model_name, brand, price, stock_quantity, category_id, color, gender, material } = req.body;
  await db.query(
    "UPDATE SHOE SET model_name=?, brand=?, price=?, stock_quantity=?, category_id=?, color=?, gender=?, material=? WHERE shoe_id=?",
    [model_name, brand, price, stock_quantity, category_id, color, gender, material, req.params.id]
  );
  res.json({ message: "Shoe updated" });
});

router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM SHOE WHERE shoe_id=?", [req.params.id]);
  res.json({ message: "Shoe deleted" });
});

export default router;
