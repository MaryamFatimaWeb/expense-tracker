import "./App.css";
import { useEffect, useState } from "react";
import API from "./services/api";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const fetchExpenses = async () => {
    try {
      const res = await API.get("/");
      setExpenses(res.data.expenses);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const filteredExpenses = expenses.filter((expense) => {
    const matchTitle = expense.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || expense.category === category;

    return matchTitle && matchCategory;
  });

  const totalAmount = filteredExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return (
    <div className="container">
    <h1>💰 Expense Tracker</h1>

<p className="subtitle">
  Track your daily expenses easily
</p>

      <div className="cards">
        <div className="card">
          <h3>Total Expenses</h3>
          <h2>Rs. {totalAmount}</h2>
        </div>

        <div className="card">
          <h3>Total Records</h3>
          <h2>{filteredExpenses.length}</h2>
        </div>
      </div>

      <ExpenseForm
        fetchExpenses={fetchExpenses}
        editingExpense={editingExpense}
        setEditingExpense={setEditingExpense}
      />

      <div className="filters">
        <input
          type="text"
          placeholder="Search Expense..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          <option>Food</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Transport</option>
          <option>Entertainment</option>
        </select>
      </div>

      <ExpenseList
        expenses={filteredExpenses}
        fetchExpenses={fetchExpenses}
        setEditingExpense={setEditingExpense}
      />
    </div>
  );
}

export default App;