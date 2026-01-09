import mongoose from "mongoose";

const financeModel = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true
    },
    amount: {
        type: Number,
        require: true

    },
    type: {
        type: String,
        enum: ["income", "expense"],
        require: true
    },
    transactionType: {
        type: String,
        enum: ['deposit', 'withdrawal' ],
        required: true
    },
    desciption: {
        type: String,
        require: true
    },
    date: {
        type: Date,
        default: Date.now
    }
},
    {
        timestamps: true
    });




    export default  mongoose.model('Finance', financeModel);