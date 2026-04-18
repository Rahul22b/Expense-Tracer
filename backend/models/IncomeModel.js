import mongoose, { Schema } from "mongoose";

const incomeSchema = new Schema({
    amount: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    source: {
        type: String, 
        required: true
    },
    date: {
        type: Date,
        required: true
    }
});

const Income = mongoose.model("Income", incomeSchema);

export default Income;