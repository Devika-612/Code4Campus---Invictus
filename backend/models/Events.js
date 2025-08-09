const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: String,
  time: String,
  venue: String,
  fees: String,
  registrationLink: String,
  image: String,
  category: String // ieee
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);
