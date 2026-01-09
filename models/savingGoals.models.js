
import mongoose from "mongoose";


const SavingsGoalSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    goalAmount: { type: Number, required: true },
    currentAmount: { type: Number, default: 0 },
    deadline: { type: Date, required: true },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("SavingsGoal", SavingsGoalSchema);
