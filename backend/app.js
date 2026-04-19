// expense tracker website
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import express from "express"
import incomes from './dummyData/income.json' with { type: 'json' }
import categories from './dummyData/categories.json' with { type: 'json' }
import authRoutes from "./Routes/authRoutes.js";
import  {connectDB} from "./config/db.js";
import Expense from "./models/ExpenseModel.js";
import Category from "./models/CategoryModel.js";
import Budget from "./models/Budgetmodel.js";
import cors from "cors";
import { ca, ur } from 'zod/v4/locales';
import Income from './models/IncomeModel.js';
import crypto from 'crypto';
import { exec } from 'child_process';
import { Resend } from 'resend';
import checkAuth from './middlewares/authMiddleware.js';
import userRoutes from './Routes/userRoutes.js';
import redisClient from './config/redis.js';







await connectDB();

const app=express();
app.use(express.json());
app.use(cookieParser(process.env.SESSION_SECRET));

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.get("/",(req,res)=>{
    return res.send("hello from backend")
})




app.use("/auth", authRoutes);
app.use("/", userRoutes);


app.get("/incomes",checkAuth,(req,res)=>{
    return res.json(incomes);
})

app.get("/categories",checkAuth,(req,res)=>{
    return res.json(categories)
})

app.get("/reports",checkAuth,(req,res)=>{
    return res.send("reports data")
})


app.get("/expenses",checkAuth,async(req,res)=>{
    const expenses = await Expense.find();
    return res.json(expenses);
});

app.get("/getIncomes",checkAuth,async(req,res)=>{
    const incomes = await Income.find();
    return res.json(incomes);
});

app.get("/getCategories",async(req,res)=>{
    const categories = await Category.find();
    return res.json(categories);
});

app.get("/getExpenses",checkAuth,async(req,res)=>{
    
    const expenses = await Expense.find();
    return res.json(expenses);
});


app.post("/addExpense",checkAuth,async (req, res) => {
    const { _id:userId} = req.user;

    console.log("_id ",userId);

        

    console.log("userisn",userId);
  try {
    const { amount, category, description, date, type} = req.body;

    // ✅ validation
    if (!amount || isNaN(amount)) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    if (!category) {
      return res.status(400).json({ error: "Category required" });
    }

    let categoryDoc;

    // 🔍 Check ObjectId
    if (mongoose.Types.ObjectId.isValid(category)) {
      categoryDoc = await Category.findById(category);

      if (!categoryDoc) {
        return res.status(404).json({ error: "Category not found" });
      }
    } else {
      // 🔍 Find by name (case insensitive)
      categoryDoc = await Category.findOne({
        name: category.toLowerCase(),
        type: "expense",
        userId
      });

      // ➕ Create if not exists
      if (!categoryDoc) {
        categoryDoc = await Category.create({
            
          name: category.toLowerCase(),
          type: "expense",
          userId
        });
      }
    }

    // 💰 handle precision (store in paise)
    let finalAmount = Math.round(Number(amount) * 100);

    // 🔁 refund logic
    if (type === "refund") {
      finalAmount = -Math.abs(finalAmount);
    } else {
      finalAmount = Math.abs(finalAmount);
    }

    const expense = await Expense.create({
      userId,
      amount: finalAmount,
      description,
      category: categoryDoc._id,
      type: type || "expense",
      date: new Date(date)
    });

    // 🔥 populate for frontend
    const populated = await expense.populate("category");

    res.status(201).json({
      ...populated.toObject(),
      amount: populated.amount / 100 // convert back
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save expense" });
  }
});

// tested localhost:4000/deleteExpense/69e39fec8b09052b0be66682
app.delete("/deleteExpense/:id",checkAuth,async (req,res)=>{
   const { id } = req.params;
    const expense = await Expense.findByIdAndDelete(id);
    return res.json(expense);
})

// tested localhost:4000/getExpense/69e39fec8b09052b0be66682
app.get("/getExpense/:id",checkAuth,async (req,res)=>{
    const { id } = req.params;
    try{
    const expense = await Expense.findById(id);
    if (!expense) {
        return res.status(404).json({ error: "Expense not found" });
    }}
    catch(err){
        console.log(err);
        return res.status(500).json({ error: "Failed to retrieve expense" });
    }


    return res.json(expense);
})

// tested
app.put("/updateExpense/:id",checkAuth,async (req,res)=>{
    const { id } = req.params;
    const data = req.body;
    try{
        const expense = await Expense.findByIdAndUpdate(id, data, { new: true });
        if (!expense) {
            return res.status(404).json({ error: "Expense not found" });
        }
        return res.json(expense);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({ error: "Failed to update expense" });
    }
})


//  tested  
app.get("/getIncome/:id",checkAuth,async (req,res)=>{
    const { id } = req.params;

    try {
        const income = await Income.findById(id);
        if (!income) {
            return res.status(404).json({ error: "Income not found" });
        }
        return res.json(income);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to retrieve income" });
    }

})


// tested
app.post("/addIncome",checkAuth,async (req,res)=>{
    const data = req.body;
    console.log(data)
    const income = new Income(data);
    try{
        await income.save();
    }catch(err){
        console.log(err);
        return res.status(500).json({ error: "Failed to save income" });
    }
    return res.json(income);
})

app.delete("/deleteIncome/:id",checkAuth,async (req,res)=>{
    const { id } = req.params;
    try {
        const income = await Income.findByIdAndDelete(id);
        if (!income) {
            return res.status(404).json({ error: "Income not found" });
        }
        return res.json(income);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to delete income" });

    }
});

app.put("/updateIncome/:id",checkAuth,async (req,res)=>{
    const { id } = req.params;
    const data = req.body;
    try {
        const income = await Income.findByIdAndUpdate(id, data, { new: true });
        if (!income) {
            return res.status(404).json({ error: "Income not found" });
        }
        return res.json(income);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to update income" });
    }
})


// tested  
app.get("/getCategory/:id",checkAuth,async (req,res)=>{
    const { id } = req.params;
    try{
     const category = await Category.findById(id);
    if (!category) {
        return res.status(404).json({ error: "Category not found" });   

    }
    return res.json(category);
}catch(err){
    console.log(err);
    return res.status(500).json({ error: "Failed to retrieve category" });
}
})
// tested
app.post("/addCategory",checkAuth,async (req,res)=>{
    const data = req.body;
    try {
        const category = new Category(data);
          const result=await category.save();
          if(!result){
            return res.status(500).json({ error: "Failed to save category" });
          }
            return res.json(category);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to save category" });
    }
})
// tested
app.put("/updateCategory/:id",checkAuth,async (req,res)=>{
    const { id } = req.params;
    const data = req.body;
    try {
        const category = await Category.findByIdAndUpdate(id, data, { returnDocument: "after" });
        if (!category) {
            return res.status(404).json({ error: "Category not found" });
        }
        return res.json(category);

    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to update category" });
    }
})
// tested
app.delete("/deleteCategory/:id",checkAuth,async (req,res)=>{
    const { id } = req.params;
    try {
            const category = await Category.findByIdAndDelete(id);
            if(!category){
                return res.status(404).json({ error: "Category not found" });
            }
            return res.json(category);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to delete category" });
    }
})



app.get("/getBudget/:id",checkAuth,async (req,res)=>{
    const { id } = req.params;
    const budget = await Budget.findById(id);
    return res.json(budget);
})

app.post("/addBudget",checkAuth,async (req,res)=>{
    const data = req.body;
    const budget = new Budget(data);
    try {
        const result = await budget.save();
        if (!result) {
            return res.status(500).json({ error: "Failed to save budget" });
        }
        return res.json(budget);
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to save budget" });
    }
})

app.put("/updateBudget/:id",checkAuth,async (req,res)=>{
    const { id } = req.params;
    const data = req.body;
    try {
        const budget = await Budget.findByIdAndUpdate(id, data, { returnDocument: "after" });
        if (!budget) {
            return res.status(404).json({ error: "Budget not found" });
        }
        return res.json(budget);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to update budget" });
    }
});


app.get("/getBudgetsProgress",checkAuth,async (req, res) => {
    try {
        const { userId, month, year } = req.query;

        const budgets = await Budget.find({ userId, month, year });

        const result = await Promise.all(
            budgets.map(async (budget) => {

                const start = new Date(year, month - 1, 1);
                const end = new Date(year, month, 31);

                const expenses = await Expense.aggregate([
                    {
                        $match: {
                            category: budget.category,
                            date: { $gte: start, $lte: end }
                        }
                    },
                    {
                        $group: {
                            _id: null,
                            total: {
                                $sum: {
                                    $cond: [
                                        { $eq: ["$type", "refund"] },
                                        { $multiply: ["$amount", -1] },
                                        "$amount"
                                    ]
                                }
                            }
                        }
                    }
                ]);

                const spent = expenses[0]?.total || 0;

                return {
                    category: budget.category,
                    limit: budget.limit,
                    spent,
                    remaining: budget.limit - spent,
                    percentUsed: (spent / budget.limit) * 100
                };
            })
        );

        res.json(result);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/analytics/monthly",checkAuth, async (req, res) => {
  try {
    // 📊 Income aggregation
    const incomeData = await Income.aggregate([
      {
        $group: {
           _id: { $month: { $toDate: "$date" } },
          total: { $sum: "$amount" }
        }
      }
    ]);

    // 📊 Expense aggregation
    const expenseData = await Expense.aggregate([
      {
        $group: {
           _id: { $month: { $toDate: "$date" } },
          total: { $sum: "$amount" }
        }
      }
    ]);

    // 🧠 Convert to map for fast lookup
    const incomeMap = {};
    const expenseMap = {};

    incomeData.forEach((item) => {
      incomeMap[item._id] = item.total;
    });

    expenseData.forEach((item) => {
      expenseMap[item._id] = item.total;
    });

    // 📅 Month names
    const months = [
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec"
    ];

    // 📦 Final result (all 12 months)
    const result = months.map((month, index) => {
      const m = index + 1;

      return {
        month,
        income: incomeMap[m] || 0,
        expense: expenseMap[m] || 0
      };
    });

    res.json(result);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});


















app.post("/generate-report",async (req,res)=>{
    // Logic for generating report
    return res.json({ message: "Report generated successfully" });
});

app.get("/export-data",(req,res)=>{
    return res.send("export data")
})

app.use("/auth", authRoutes);



app.get("/register",(req,res)=>{
    return res.send("register")
})





app.listen(4000,()=>{
    console.log("server is running on port 4000")
})  

