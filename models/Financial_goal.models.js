import mongoose from "mongoose";

const Finance_goalModel = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true
    },
    name: {
        type: String,
        require: true
    },
    targetAmount: {
        type: Number,
        require: true
    },
    savedAmount: {
        type: Number,
        require: true
    },
    deadline: {
        type: Date,

    },
    progress: {
        type: Number,

    }

})


export default mongoose.model('Finance_goal', Finance_goalModel);