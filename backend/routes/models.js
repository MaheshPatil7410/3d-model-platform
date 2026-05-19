const express = require("express");
const router = express.Router();
const Model = require("../models/Model");

// GET ALL
router.get("/", async (req, res) => {
  const models = await Model.find();
  res.json(models);
});

// ADD
router.post("/", async (req, res) => {
  const newModel = new Model(req.body);
  await newModel.save();
  res.json({ message: "Model added ✅" });
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Model.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted ❌" });
});

// EDIT
router.put("/:id", async (req, res) => {
  await Model.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Updated ✏" });
});

module.exports = router;