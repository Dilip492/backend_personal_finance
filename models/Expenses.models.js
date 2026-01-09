import mongoose from "mongoose";

const ExpenseModel = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true
    },
    type: {
        type: String,
        enum: ["income", "expense"], // restrict values
        default: "income", // since this is IncomeModel
        required: true,
    },
    description:{
        type:String,
        require:true
    },
    amount:{
        type:Number,
        require:true
    },
    category:{
        type:String,
        require:true
    },
    Date:{
        type:Date,
        default:Date.now
    }

})

export default mongoose.model('Expense',ExpenseModel);