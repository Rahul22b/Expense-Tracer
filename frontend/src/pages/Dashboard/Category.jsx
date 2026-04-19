import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import toast from "react-hot-toast";

const API = "http://localhost:4000";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: "",
    type: "expense",
    color: "#000000",
    icon: "tag"
  });
  const [editingId, setEditingId] = useState(null);

  // 🔄 Fetch
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API}/getCategories`, {
        credentials: "include"
      });
      const data = await res.json();
      setCategories(data);
    } catch {
      toast.error("Failed to load categories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 🧾 Input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  // ➕ Add / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      return toast.error("Name required");
    }

    try {
      const url = editingId
        ? `${API}/updateCategory/${editingId}`
        : `${API}/addCategory`;

      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Error");
      }

      toast.success(editingId ? "Updated" : "Added");
      resetForm();
      fetchCategories();

    } catch (err) {
      if (err.message.includes("duplicate")) {
        toast.error("Category already exists");
      } else {
        toast.error("Operation failed");
      }
    }
  };

  // ✏️ Edit
  const handleEdit = (c) => {
    setForm({
      name: c.name,
      type: c.type,
      color: c.color,
      icon: c.icon
    });
    setEditingId(c._id);
  };

  // ❌ Delete
  const handleDelete = async (c) => {
    if (c.isDefault) {
      return toast.error("Cannot delete default category");
    }

    if (!confirm("Delete this category?")) return;

    try {
      const res = await fetch(`${API}/deleteCategory/${c._id}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (!res.ok) throw new Error();

      toast.success("Deleted");
      setCategories((prev) => prev.filter((i) => i._id !== c._id));

    } catch {
      toast.error("Delete failed");
    }
  };

  // 🔄 Reset
  const resetForm = () => {
    setForm({
      name: "",
      type: "expense",
      color: "#000000",
      icon: "tag"
    });
    setEditingId(null);
  };

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">
          {editingId ? "Edit Category" : "Add Category"}
        </h1>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="bg-zinc-900 p-4 rounded space-y-3">

          <input
            name="name"
            placeholder="Category Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 bg-black text-white"
          />

          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-full p-2 bg-black text-white"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <input
            type="color"
            name="color"
            value={form.color}
            onChange={handleChange}
            className="w-full h-10"
          />

          <input
            name="icon"
            placeholder="Icon name"
            value={form.icon}
            onChange={handleChange}
            className="w-full p-2 bg-black text-white"
          />

          <div className="flex gap-2">
            <button className="bg-blue-600 px-4 py-2 w-full">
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

        {/* LIST */}
        <div className="mt-6 space-y-2">
          {categories.map((c) => (
            <div
              key={c._id}
              className="bg-zinc-800 p-3 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{c.name}</p>
                <p className="text-sm text-gray-400">{c.type}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(c)}
                  className="bg-yellow-500 px-3 py-1 text-sm rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(c)}
                  className="bg-red-600 px-3 py-1 text-sm rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default Category;