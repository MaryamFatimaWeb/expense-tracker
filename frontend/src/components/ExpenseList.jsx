import ExpenseItem from "./ExpenseItem";

function ExpenseList({
  expenses,
  fetchExpenses,
  setEditingExpense,
}) {
  return (
    <div>
      <h2>All Expenses</h2>

      {expenses.length === 0 ? (
       <div style={{ textAlign: "center", padding: "20px" }}>
  <h3>📭 No Expenses Yet</h3>
  <p>Add your first expense.</p>
</div>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem
            key={expense._id}
            expense={expense}
            fetchExpenses={fetchExpenses}
            setEditingExpense={setEditingExpense}
          />
        ))
      )}
    </div>
  );
}

export default ExpenseList;