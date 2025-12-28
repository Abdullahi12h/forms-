const expenseController=require("../controller/expenseController")
const express=require("express")

const router=express.Router()

router.post("/create/expense", expenseController.createExpense)
router.get("/read/expense",expenseController.getExpenses)
router.get("/readsingle/expense/:id",expenseController.getExpenseById)
router.delete("/delete/expense/:id",expenseController.deleteExpense)
router.put("/update/expense/:id",expenseController.updateExpense)

module.exports=router