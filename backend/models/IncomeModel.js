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
    required: true,
    trim: true
  },

  source: {
    type: String,
    required: true,
    trim: true
  },

  date: {
    type: Date,
    required: true,
    default: Date.now,
    index: true
  }

}, { timestamps: true });

/* 🔒 Ensure amount always positive */
incomeSchema.pre("save", function (next) {
  this.amount = Math.abs(this.amount);
  next();
});

/* ⚡ Index for dashboard queries */
incomeSchema.index({ userId: 1, date: -1 });

const Income = mongoose.model("Income", incomeSchema);

export default Income;