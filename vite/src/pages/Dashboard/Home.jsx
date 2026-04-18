import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import ExpenseChart from "../../components/ExpenseChart";
import IncomeExpenseBar from "../../components/IncomeExpenseBar";

const Home = () => {

   const income = 50000;
  const expense = 20000;

   const [transactions] = useState([
    { id: 1, type: "income", amount: 50000, date: "2026-01-10" },
    { id: 2, type: "expense", amount: 12000, date: "2026-01-12" },
    { id: 3, type: "income", amount: 20000, date: "2026-02-01" },
    { id: 4, type: "expense", amount: 8000, date: "2026-02-05" },
  ]);

  const monthlyData = [
    { month: "Jan", income: 40000, expense: 15000 },
    { month: "Feb", income: 45000, expense: 18000 },
    { month: "Mar", income: 50000, expense: 20000 },
  ];

  const [incomeList, setIncomeList] = useState([]);
  const [expenseList, setExpenseList] = useState([]);

  // (temporary demo data or later replace with API/localStorage)
  useEffect(() => {
    const savedIncome = JSON.parse(localStorage.getItem("income")) || [];
    const savedExpense = JSON.parse(localStorage.getItem("expense")) || [];

    setIncomeList(savedIncome);
    setExpenseList(savedExpense);
  }, []);

  const totalIncome = incomeList.reduce((sum, item) => sum + item.amount, 0);
  const totalExpense = expenseList.reduce((sum, item) => sum + item.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto">

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          
          <div className="bg-green-600 text-white p-4 rounded">
            <h2 className="text-lg">Income</h2>
            <p className="text-2xl font-bold">₹{totalIncome}</p>
          </div>

          <div className="bg-red-600 text-white p-4 rounded">
            <h2 className="text-lg">Expense</h2>
            <p className="text-2xl font-bold">₹{totalExpense}</p>
          </div>

          <div className="bg-blue-600 text-white p-4 rounded">
            <h2 className="text-lg">Balance</h2>
            <p className="text-2xl font-bold">₹{balance}</p>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="grid grid-cols-2 gap-6">

          {/* Income */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Recent Income</h3>

            <div className="space-y-2">
              {incomeList.slice(-5).map((item, i) => (
                <div key={i} className="bg-zinc-800 text-white p-3 rounded">
                  ₹{item.amount} - {item.source}
                </div>
              ))}
            </div>
          </div>

          {/* Expense */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Recent Expense</h3>

            <div className="space-y-2">
              {expenseList.slice(-5).map((item, i) => (
                <div key={i} className="bg-zinc-800 text-white p-3 rounded">
                  ₹{item.amount} - {item.category}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

       <div className="p-6">
      
      {/* Pie Chart */}
      <ExpenseChart income={income} expense={expense} />

      {/* Bar Chart */}
      <IncomeExpenseBar data={monthlyData} />
    </div>



    </>
  );
};

export default Home;