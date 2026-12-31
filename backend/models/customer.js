
const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  phone: String,
  address: String,
  city: String,
  status: {
    type: String,
    default: "Active"
  }
});

module.exports = mongoose.model("Customer", customerSchema);
