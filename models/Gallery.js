const { Schema, model } = require("mongoose");

const gallerySchema = new Schema({
  title: { type: String, required: true },
  imageUrl: { type: String, required: true },
  description: { type: String },
});

module.exports = model("Gallery", gallerySchema);
