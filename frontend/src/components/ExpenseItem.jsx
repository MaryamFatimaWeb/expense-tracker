import API from "../services/api";

function ExpenseItem({
  expense,
  fetchExpenses,
  setEditingExpense,
}) {
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/delete/${expense._id}`);
      fetchExpenses();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="expense-card">
      <div>
        <h3>{expense.title}</h3>

        <p>💰 Rs. {expense.amount}</p>

        <p>📂 {expense.category}</p>

        <p>📅 {new Date(expense.date).toLocaleDateString()}</p>
      </div>

      <div className="buttons">
        <button
          className="edit-btn"
          onClick={() => setEditingExpense(expense)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ExpenseItem;