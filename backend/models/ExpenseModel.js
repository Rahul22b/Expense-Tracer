import mongoose, { Schema } from "mongoose";

const expenseSchema = new Schema({
    amount: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    type: {
        type: String,
        enum: ["expense", "refund"],
        default: "expense"
    },
    date: {
        type: Date,
        required: true,
        default: Date.now
    }
});

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;