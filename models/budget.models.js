import mongoose from "mongoose";


const BudgetModel = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true
    },
    type: {
        type: String,
        require: true
    },
    amount: {
        type: Number,
        require: true

    },
    startDate: {
        type: Date,
        require: true
    },
    endDate: {
        type: Date,
        required: true,
        validate: {
            validator: function (value) {
                // Ensure endDate is greater than or equal to startDate
                if (!this.startDate || !value) return true;
                return new Date(value) >= new Date(this.startDate);
            },
            message: "End date must be greater than or equal to the start date.",
        }
    }
})


export default mongoose.model('Budget',BudgetModel);
