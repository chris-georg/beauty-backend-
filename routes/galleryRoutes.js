const express = require("express");
const router = express.Router();
const Gallery = require("../models/Gallery");

// GET all gallery items
router.get("/", async (req, res) => {
  try {
    const galleries = await Gallery.find();
    res.json(galleries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new gallery item
router.post("/", async (req, res) => {
  const { title, imageUrl } = req.body;

  if (!title || !imageUrl) {
    return res.status(400).json({ message: "Title and image URL are required" });
  }

  try {
    const gallery = await Gallery.create(req.body);
    res.status(201).json(gallery);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update a gallery item
router.put("/:id", async (req, res) => {
  try {
    const updated = await Gallery.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Gallery item not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE a gallery item
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Gallery.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Gallery item not found" });
    res.json({ message: "Gallery item deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
