import mongoose from "mongoose";

const TransactionModel = new mongoose.Schema({

    UserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        require: true
    },
    name: {
        type: String,
        require: true
    },
    type: {
        type: String,
        required: true,
        enum: ["income", "expense"],  // Only allow these two values
    },
    amount: {
        type: Number,
        require: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    category: {
        type: String,
        require: true
    }


})

export default mongoose.model('Transaction', TransactionModel);

