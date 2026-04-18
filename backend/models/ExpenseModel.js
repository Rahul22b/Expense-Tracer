import mongoose, { Schema } from "mongoose";

const expenseSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    index: true
  },

  amount: {
    type: Number, // store in paise (integer)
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

  type: {
    type: String,
    enum: ["expense", "refund"],
    default: "expense"
  },

  date: {
    type: Date,
    required: true,
    default: Date.now,
    index: true
  }

}, { timestamps: true });

/* 🔒 Ensure correct amount sign */
expenseSchema.pre("save", function (next) {
  if (this.type === "refund") {
    this.amount = -Math.abs(this.amount); // always negative
  } else {
    this.amount = Math.abs(this.amount);  // always positive
  }
  next();
});

/* ⚡ Index for analytics */
expenseSchema.index({ userId: 1, date: -1 });

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;