import { useState } from "react";
import Navbar from "../../components/Navbar";

const Expense = () => {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    amount: "",
    category: "",
    date: "",
    description: ""
  });

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // add expense
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount || isNaN(form.amount)) return;

    const newExpense = {
      ...form,
      amount: parseFloat(form.amount),
      id: Date.now()
    };

    setExpenses((prev) => [...prev, newExpense]);

    // reset form
    setForm({
      amount: "",
      category: "",
      date: "",
      description: ""
    });
  };

  // delete expense
  const handleDelete = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  // total expense
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Expense</h1>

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
            name="category"
            placeholder="Category (Food, Rent...)"
            value={form.category}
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

          <button className="bg-red-500 px-4 py-2 w-full">
            Add Expense
          </button>
        </form>

        {/* SUMMARY */}
        <div className="mt-6 text-lg font-semibold">
          Total Expense: ₹{total}
        </div>

        {/* LIST */}
        <div className="mt-4 space-y-2">
          {expenses.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-800 p-3 rounded flex justify-between items-center"
            >
              <div>
                <p>₹{item.amount}</p>
                <p className="text-sm text-gray-400">{item.category}</p>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>

              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-600 px-3 py-1 text-sm rounded"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Expense;