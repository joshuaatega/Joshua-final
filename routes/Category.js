const express = require("express");
const router = express.Router();

//import model
const { Category } = require("../models");
const { where } = require("sequelize");

//routes
//add new category
router.post("/new", async (req, res) => {
  try {
    //add new customer
    const Category = req.body;
    await Category.create(Category);
    res.status(200).send({
      message: "Succesfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during new Category",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listOfCategory = await Category.findAll();
    res.status(200).json(listOfCategory);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Category data",
      error,
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { name, type } = req.body;
    //update to the db
    const updatedCategory = await Category.update(
      {
        name: name,
        type: type,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Successfully updated",
      data: updatedCategory,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error acoured when updating Category record.",
      error,
    });
  }
});

module.exports = router;
