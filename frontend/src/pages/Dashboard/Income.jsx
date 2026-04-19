import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import toast from "react-hot-toast";

const API = "http://localhost:4000";

const Income = () => {
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    amount: "",
    source: "",
    date: "",
    description: ""
  });

  // 🔄 Fetch
  const fetchIncomes = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/getIncomes`,{
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include"
      });
      const data = await res.json();
      setIncomes(data || []);
    } catch {
      toast.error("Failed to load incomes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncomes();
  }, []);

  // 🧾 Input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  // 🧠 Submit decision
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount || isNaN(form.amount)) {
      return toast.error("Enter valid amount");
    }

    editingId ? updateIncome() : addIncome();
  };

  // ➕ Add
  const addIncome = async () => {
    try {
      const res = await fetch(`${API}/addIncome`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          amount: Number(form.amount)
        }),
        credentials: "include"
      });

      if (!res.ok) throw new Error();

      toast.success("Income added");
      await fetchIncomes();
      resetForm();

    } catch {
      toast.error("Failed to add income");
    }
  };

  // ✏️ Update
  const updateIncome = async () => {
    try {
      const res = await fetch(`${API}/updateIncome/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          amount: Number(form.amount)
        }),
        credentials: "include"
      });

      if (!res.ok) throw new Error();

      toast.success("Income updated");
      await fetchIncomes();
      resetForm();

    } catch {
      toast.error("Failed to update income");
    }
  };

  // 🔄 Reset
  const resetForm = () => {
    setForm({
      amount: "",
      source: "",
      date: "",
      description: ""
    });
    setEditingId(null);
  };

  // ✏️ Edit click
  const handleEdit = (item) => {
    setForm({
      amount: item.amount,
      source: item.source,
      date: item.date?.slice(0, 10),
      description: item.description
    });
    setEditingId(item._id);
  };

  // ❌ Delete
  const handleDelete = async (id) => {
    try {
      await fetch(`${API}/deleteIncome/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      setIncomes((prev) => prev.filter((i) => i._id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  const total = incomes.reduce((sum, i) => sum + i.amount, 0);

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-4xl mx-auto">

        <h1 className="text-2xl font-bold mb-4">
          {editingId ? "Edit Income" : "Add Income"}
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

          <input
            type="text"
            name="source"
            placeholder="Source (Salary, Freelance...)"
            value={form.source}
            onChange={handleChange}
            className="w-full p-2 bg-black text-white"
          />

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
            <button className="bg-green-500 px-4 py-2 w-full">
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
          Total Income: ₹{total}
        </div>

        {/* LIST */}
        <div className="mt-4 space-y-2">
          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : (
            incomes.map((item) => (
              <div
                key={item._id}
                className="bg-zinc-800 p-3 rounded flex justify-between items-center"
              >
                <div>
                  <p>₹{item.amount}</p>
                  <p className="text-sm text-gray-400">{item.source}</p>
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

export default Income;