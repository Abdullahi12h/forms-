const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  amount: {
    type: Number, 
    required: true,
  },
  paidDate: {
    type: Date,
    default: Date.now, 
  },
});

module.exports = mongoose.model("expense", expenseSchema)
