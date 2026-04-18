import mongoose, { Schema } from "mongoose";

const budgetSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    index: true
  },

  category: {
    type: Schema.Types.ObjectId,
    ref: "Category",
    required: true
  },

  limit: {
    type: Number, // store in paise (integer)
    required: true,
    min: 0
  },

  spent: {
    type: Number, // cached value (optional optimization)
    default: 0
  },

  month: {
    type: Number,
    required: true,
    min: 1,
    max: 12
  },

  year: {
    type: Number,
    required: true,
    min: 2000
  }

}, { timestamps: true });

/* 🔒 Prevent duplicate budgets */
budgetSchema.index(
  { userId: 1, category: 1, month: 1, year: 1 },
  { unique: true }
);

/* ⚡ Virtual: remaining */
budgetSchema.virtual("remaining").get(function () {
  return this.limit - this.spent;
});

/* ⚡ Virtual: percentage used */
budgetSchema.virtual("usedPercentage").get(function () {
  if (this.limit === 0) return 0;
  return Math.min((this.spent / this.limit) * 100, 100);
});

/* 🔁 Ensure virtuals in response */
budgetSchema.set("toJSON", { virtuals: true });
budgetSchema.set("toObject", { virtuals: true });

const Budget = mongoose.model("Budget", budgetSchema);

export default Budget;