import { useEffect, useState } from "react";

const API = "http://localhost:4000";

const IncomeDetail = ({ id }) => {
    const [income, setIncome] = useState(null);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch income
  const fetchIncome = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API}/getIncome/${id}`,{
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include"

      });
      const data = await res.json();
      setIncome(data);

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
    fetchIncome();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!income) return <p>No income found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Income Detail</h2>

      <div style={{ border: "1px solid #ccc", padding: "15px" }}>
        <p><b>ID:</b> {income._id}</p>

        <p>
          <b>Amount:</b>{" "}
          {income.isRefund ? "-" : ""}{Number(income.amount).toFixed(2)}
        </p>

        <p>
          <b>Description:</b> {income.description}
        </p>

        <p>
          <b>Category:</b>{" "}
          {category ? category.name : income.category}
        </p>

        <p>
          <b>Refund:</b> {income.isRefund ? "Yes" : "No"}
        </p>

        <p>
          <b>Date:</b>{" "}
          {new Date(income.date).toLocaleDateString()}
        </p>

        <p>
          <b>Created At:</b>{" "}
          {new Date(income.createdAt).toLocaleString()}
        </p>

        <p>
          <b>Updated At:</b>{" "}
          {new Date(income.updatedAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default IncomeDetail;