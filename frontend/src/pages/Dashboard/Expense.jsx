import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import toast from "react-hot-toast";

const API = "http://localhost:4000";

const Expense = () => {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    amount: "",
    category: "",
    date: "",
    description: ""
  });

  // 🔄 Fetch
  const fetchData = async () => {
    try {
      setLoading(true);

      const [expRes, catRes] = await Promise.all([
        fetch(`${API}/getExpenses`,{
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include"
        }),
        fetch(`${API}/categories`,{
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include"
        })
      ]); 
      
      setExpenses(await expRes.json());
      setCategories(await catRes.json());
    } catch {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🧾 Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  // 🧠 Submit decides only
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount || isNaN(form.amount)) {
      return toast.error("Enter valid amount");
    }

    if (editingId) {
      updateExpense();
    } else {
      addExpense();
    }
  };

  // ➕ ADD
  const addExpense = async () => {
    try {
      const res = await fetch(`${API}/addExpense`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          ...form,
          amount: Number(form.amount)
        })
      });

      if (!res.ok) throw new Error();

      toast.success("Expense added");

      await fetchData();
      resetForm();

    } catch {
      toast.error("Failed to add expense");
    }
  };

  // ✏️ UPDATE
  const updateExpense = async () => {
    try {
      const res = await fetch(`${API}/updateExpense/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          ...form,
          amount: Number(form.amount)
        })
      });

      if (!res.ok) throw new Error();

      toast.success("Expense updated");

      await fetchData();
      resetForm();

    } catch {
      toast.error("Failed to update expense");
    }
  };

  // 🔄 Reset
  const resetForm = () => {
    setForm({
      amount: "",
      category: "",
      date: "",
      description: ""
    });
    setEditingId(null);
  };

  // ✏️ Edit
  const handleEdit = (item) => {
    setForm({
      amount: item.amount*100,
      category: item.category?._id || item.category,
      date: item.date?.slice(0, 10),
      description: item.description
    });
    setEditingId(item._id);
  };

  // ❌ Delete
  const handleDelete = async (id) => {
    try {
      await fetch(`${API}/deleteExpense/${id}`, { method: "DELETE" ,credentials: true});
      setExpenses((prev) => prev.filter((i) => i._id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

 const total = expenses.reduce((sum, i) => sum + i.amount, 0) / 100;

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">
          {editingId ? "Edit Expense" : "Add Expense"}
        </h1>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="bg-zinc-900 p-4 rounded space-y-3">

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            className="w-full p-2 bg-black text-white"
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full p-2 bg-black text-white"
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full p-2 bg-black text-white"
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="w-full p-2 bg-black text-white"
          />

          <div className="flex gap-2">
            <button className="bg-red-500 px-4 py-2 w-full">
              {editingId ? "Update" : "Add"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-500 px-4 py-2 w-full"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* TOTAL */}
        <div className="mt-6 text-lg font-semibold">
          Total Expense: ₹{total}
        </div>

        {/* LIST */}
        <div className="mt-4 space-y-2">
          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : (
            expenses.map((item) => (
              <div
                key={item._id}
                className="bg-zinc-800 p-3 rounded flex justify-between items-center"
              >
                <div>
                  <p>₹{item.amount/100}</p>
                  <p className="text-sm text-gray-400">
                    {item.category?.name}
                  </p>
                  <p className="text-xs text-gray-500">{item.description}</p>
                  <p className="text-xs text-gray-600">
                    {item.date?.slice(0, 10)}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-yellow-500 px-3 py-1 text-sm rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item._id)}
                    className="bg-red-600 px-3 py-1 text-sm rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default Expense;