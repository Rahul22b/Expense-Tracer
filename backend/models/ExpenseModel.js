import mongoose, { Schema } from "mongoose";


const expenseSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    index: true
  },

  amount: {
    type: Number, // always positive (paise)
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
    required: true,
    index: true
  },

  isRefund: {
    type: Boolean,
    default: false
  },

  date: {
    type: Date,
    default: Date.now,
    index: true
  }

}, { timestamps: true });

/* ⚡ Index */
expenseSchema.index({ userId: 1, date: -1 });

const Expense = mongoose.model("Expense", expenseSchema);
export default Expense;