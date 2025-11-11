const { Schema, model } = require("mongoose");

const reviewSchema = new Schema({
  clientName: { type: String, required: true },
  rating: { type: Number, required: true },
  comment: { type: String },
});

module.exports = model("Review", reviewSchema);
