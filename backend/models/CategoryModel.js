import mongoose, { Schema } from "mongoose";

const categorySchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    index: true
  },

  name: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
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
  },

  isDefault: {
    type: Boolean,
    default: false
  }

}, { timestamps: true });

/* 🔒 Unique per user + type */
categorySchema.index(
  { userId: 1, name: 1, type: 1 },
  { unique: true }
);

const Category = mongoose.model("Category", categorySchema);

export default Category;