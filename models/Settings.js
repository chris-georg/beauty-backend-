const { Schema, model } = require("mongoose");

const settingsSchema = new Schema({
  key: { type: String, required: true, unique: true },
  value: { type: String, required: true },
});

module.exports = model("Settings", settingsSchema);
