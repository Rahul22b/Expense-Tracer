import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import ExpenseChart from "../../components/ExpenseChart";
import IncomeExpenseBar from "../../components/IncomeExpenseBar";

const API = "http://localhost:4000";

const Home = () => {
  const [incomeList, setIncomeList] = useState([]);
  const [expenseList, setExpenseList] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);

  // 💰 format currency
  const format = (num) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR"
    }).format(num || 0);

  // 🔄 fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [incomeRes, expenseRes, monthlyRes] = await Promise.all([
          fetch(`${API}/getIncomes`,{
            method: "GET",
            headers: {
              "Content-Type": "application/json"
            },
            credentials: "include"
          }),
          fetch(`${API}/getExpenses`,{
            method: "GET",
            headers: {
              "Content-Type": "application/json"
            },
            credentials: "include"
          }),
          fetch(`${API}/analytics/monthly`,{
            method: "GET",
            headers: {
              "Content-Type": "application/json"
            },
            credentials: "include"
          })
        ]);

        const incomeData = await incomeRes.json();
        const expenseData = await expenseRes.json();
        const monthly = await monthlyRes.json();

        setIncomeList(incomeData || []);
        setExpenseList(expenseData || []);
        setMonthlyData(monthly || []);

      } catch (err) {
        console.error("Dashboard error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 📊 calculations (safe)
  const totalIncome = incomeList.reduce((s, i) => s + (i.amount || 0), 0);
  const totalExpense = expenseList.reduce((s, i) => s + (i.amount || 0), 0);
  const balance = totalIncome - totalExpense;

  // 🧾 recent sorted (latest first)
  const recentIncome = [...incomeList]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const recentExpense = [...expenseList]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto">

        {/* Loading */}
        {loading && (
          <div className="text-center text-gray-400 mb-6">
            Loading dashboard...
          </div>
        )}

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

          <div className="bg-green-600 text-white p-4 rounded-lg shadow">
            <h2>Income</h2>
            <p className="text-2xl font-bold">{format(totalIncome/100)}</p>
          </div>

          <div className="bg-red-600 text-white p-4 rounded-lg shadow">
            <h2>Expense</h2>
            <p className="text-2xl font-bold">{format(totalExpense/100)}</p>
          </div>

          <div className="bg-blue-600 text-white p-4 rounded-lg shadow">
            <h2>Balance</h2>
            <p className="text-2xl font-bold">{format(balance/100)}</p>
          </div>

        </div>

        {/* Recent */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Income */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Recent Income</h3>

            {recentIncome.length === 0 ? (
              <p className="text-gray-400">No income data</p>
            ) : (
              <div className="space-y-2">
                {recentIncome.map((item) => (
                  <div key={item._id} className="bg-zinc-800 p-3 rounded">
                    ₹{item.amount} - {item.source}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Expense */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Recent Expense</h3>

            {recentExpense.length === 0 ? (
              <p className="text-gray-400">No expense data</p>
            ) : (
              <div className="space-y-2">
                {recentExpense.map((item) => (
                  <div key={item._id} className="bg-zinc-800 p-3 rounded">
                    ₹{item.amount} - {item.description}
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Charts */}
        <div className="mt-8 space-y-8">
          <ExpenseChart income={totalIncome/100} expense={totalExpense/100} />
          <IncomeExpenseBar data={monthlyData} />
        </div>

      </div>
    </>
  );
};

export default Home;