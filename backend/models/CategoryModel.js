import mongoose, { Schema } from "mongoose";

const categorySchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    type: {
        type: String,
        enum: ["expense", "income"],
        required: true
    },
    color: {
        type: String,
        default: "#000000"
    },
    icon: {
        type: String,
        default: "tag"
    }
});

const Category = mongoose.model("Category", categorySchema);

export default Category;