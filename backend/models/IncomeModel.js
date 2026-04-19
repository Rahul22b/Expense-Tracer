import mongoose, { Schema } from "mongoose";

const incomeSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    index: true
  },

  amount: {
    type: Number, // store in paise (integer)
    required: true,
    min: 0
  },

  description: {
    type: String,
    trim: true
  },

  category: {
    type: Schema.Types.ObjectId,
    ref: "Category",
    required: true,
    index: true
  },

  date: {
    type: Date,
    default: Date.now,
    index: true
  }

}, { timestamps: true });




/* ⚡ Index for dashboard queries */
incomeSchema.index({ userId: 1, date: -1 });

const Income = mongoose.model("Income", incomeSchema);

export default Income;