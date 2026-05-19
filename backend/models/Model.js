const mongoose = require("mongoose");

const modelSchema = new mongoose.Schema({
  name: String,
  type: String,
  thumbnail: String,
  video: String,
  file: String
});

module.exports = mongoose.model("Model", modelSchema);