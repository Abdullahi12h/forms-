const expenseModel=require("../models/expenseModel")
const createExpense = async (req, res) => {
  try {
    const { name, amount } = req.body;
    if (!name || !amount) {
      return res.status(400).json({ message: "Name and amount are required" });
    }

    const newData = new expenseModel({ name, amount });

    const saveData = await newData.save();

    res.status(201).json(saveData); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getExpenses = async (req, res) => {
    try {
      const expenses = await expenseModel.find().sort({ paidDate: -1 }); // newest first
      res.status(200).json(expenses);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  };
  
  //  READ Single Expense
  const getExpenseById = async (req, res) => {
    try {
      const expense = await expenseModel.findById(req.params.id);
      if (!expense) return res.status(404).json({ message: "Expense not found" });
      res.status(200).json(expense);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  };
  
  // UPDATE Expense
  const updateExpense = async (req, res) => {
    try {
      const { name, amount } = req.body;
      const updatedExpense = await expenseModel.findByIdAndUpdate(
        req.params.id,
        { name, amount },
        { new: true, runValidators: true } // return updated doc
      );
  
      if (!updatedExpense) return res.status(404).json({ message: "Expense not found" });
      res.status(200).json(updatedExpense);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  };
  
  //  DELETE Expense
  const deleteExpense = async (req, res) => {
    try {
      const deletedExpense = await expenseModel.findByIdAndDelete(req.params.id);
      if (!deletedExpense) return res.status(404).json({ message: "Expense not found" });
      res.status(200).json({ message: "Expense deleted successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  };

  module.exports = {createExpense, getExpenses, getExpenseById, updateExpense,deleteExpense};
  
