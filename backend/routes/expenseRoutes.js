const express = require("express");
const router = express.Router();

const {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
} = require("../controllers/expenseController");

router.get("/", getExpenses);
router.post("/add", addExpense);
router.put("/update/:id", updateExpense);
router.delete("/delete/:id", deleteExpense);

module.exports = router;