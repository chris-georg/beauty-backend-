const { Schema, model } = require("mongoose");

const bookingSchema = new Schema({
  clientName: { type: String, required: true },
  service: { type: String, required: true },
  date: { type: Date, required: true },
  email: { type: String },
});

module.exports = model("Booking", bookingSchema);
