import mongoose from "mongoose";

const CategoryModel = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,            // Clean up whitespace
        unique: false,         // Optional: true if category names must be unique per user
    },
    type: {
        type: String,
        required: true,
        enum: ["income", "expense"],  // Only allow these two values
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    }
});

// Update 'updatedAt' automatically before save
CategoryModel.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

export default mongoose.model('Category', CategoryModel);
