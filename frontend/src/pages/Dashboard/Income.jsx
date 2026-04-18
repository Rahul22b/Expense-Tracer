import { useState } from "react";
import Navbar from "../../components/Navbar";

const Income = () => {
  const [incomes, setIncomes] = useState([]);
  const [form, setForm] = useState({
    amount: "",
    source: "",
    date: "",
    description: ""
  });

  // handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // add income
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount || isNaN(form.amount)) return;

    const newIncome = {
      ...form,
      amount: parseFloat(form.amount),
      id: Date.now()
    };

    setIncomes((prev) => [...prev, newIncome]);

    // reset form
    setForm({
      amount: "",
      source: "",
      date: "",
      description: ""
    });
  };

  // delete income
  const handleDelete = (id) => {
    setIncomes(incomes.filter((item) => item.id !== id));
  };

  // total income
  const total = incomes.reduce((sum, item) => sum + item.amount, 0);

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Income</h1>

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

          <button className="bg-green-500 px-4 py-2 w-full">
            Add Income
          </button>
        </form>

        {/* SUMMARY */}
        <div className="mt-6 text-lg font-semibold">
          Total Income: ₹{total}
        </div>

        {/* LIST */}
        <div className="mt-4 space-y-2">
          {incomes.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-800 p-3 rounded flex justify-between items-center"
            >
              <div>
                <p>₹{item.amount}</p>
                <p className="text-sm text-gray-400">{item.source}</p>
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

export default Income;