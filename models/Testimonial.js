const { Schema, model } = require("mongoose");

const testimonialSchema = new Schema({
  clientName: { type: String, required: true },
  message: { type: String, required: true },
  rating: { type: Number, required: true },
});

module.exports = model("Testimonial", testimonialSchema);
