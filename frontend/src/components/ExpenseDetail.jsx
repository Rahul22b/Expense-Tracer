import { useEffect, useState } from "react";

const API = "http://localhost:4000";

const ExpenseDetail = ({ id }) => {
    const [expense, setExpense] = useState(null);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch expense
  const fetchExpense = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API}/getExpense/${id}`,{
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include"

      });
      const data = await res.json();
      setExpense(data);

      // fetch category name if category is ObjectId
      if (data?.category) {
        const catRes = await fetch(`${API}/getCategory/${data.category}`,{
            method: "GET",
            credentials: "include"
        });
        const catData = await catRes.json();
        setCategory(catData);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load income detail");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpense();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!expense) return <p>No expense found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Expense Detail</h2>

      <div style={{ border: "1px solid #ccc", padding: "15px" }}>
        <p><b>ID:</b> {expense._id}</p>

        <p>
          <b>Amount:</b>{" "}
          {expense.isRefund ? "-" : ""}{Number(expense.amount).toFixed(2)}
        </p>

        <p>
          <b>Description:</b> {expense.description}
        </p>

        <p>
          <b>Category:</b>{" "}
          {category ? category.name : expense.category}
        </p>

        <p>
          <b>Refund:</b> {expense.isRefund ? "Yes" : "No"}
        </p>

        <p>
          <b>Date:</b>{" "}
          {new Date(expense.date).toLocaleDateString()}
        </p>

        <p>
          <b>Created At:</b>{" "}
          {new Date(expense.createdAt).toLocaleString()}
        </p>

        <p>
          <b>Updated At:</b>{" "}
          {new Date(expense.updatedAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default ExpenseDetail;