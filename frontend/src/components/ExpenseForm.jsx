import { useEffect, useState } from "react";
import API from "../services/api";

function ExpenseForm({
  fetchExpenses,
  editingExpense,
  setEditingExpense,
}) {
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
  });

  useEffect(() => {
    if (editingExpense) {
      setExpense({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
      });
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !expense.title ||
      !expense.amount ||
      !expense.category
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editingExpense) {
        await API.put(
          `/update/${editingExpense._id}`,
          expense
        );

        setEditingExpense(null);
      } else {
        await API.post("/add", expense);
      }

      setExpense({
        title: "",
        amount: "",
        category: "",
      });

      fetchExpenses();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Expense Title"
        value={expense.title}
        onChange={handleChange}
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={expense.amount}
        onChange={handleChange}
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={expense.category}
        onChange={handleChange}
      />

      <button type="submit">
        {editingExpense ? "Update Expense" : "Add Expense"}
      </button>
    </form>
  );
}

export default ExpenseForm;