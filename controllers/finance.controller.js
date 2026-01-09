// const financeModel = require("../models/finance.models");
import financeModel from "../models/finance.models.js"

// const incomeModel = require("../models/Income.models")
import incomeModel from "../models/Income.models.js"

// const expenseModel = require("../models/Expenses.models")
import expenseModel from "../models/Expenses.models.js";
// const BudgetModel = require("../models/budget.models");

// const budgetModels = require("../models/budget.models");
import budgetModels from "../models/budget.models.js"
// const financial_goal = require("../models/Financial_goal.models");
import financial_goal from "../models/Financial_goal.models.js";
// const TransactionModels = require("../models/Transaction.models");
import TransactionModels from "../models/Transaction.models.js"
// const SavingsGoal = require("../models/savingGoals.models")
import SavingsGoal from "../models/savingGoals.models.js"


import categoryModels from "../models/category.models.js";

// const { findById } = require("../models/user.models");

// const mongoose = require('mongoose');
import mongoose from "mongoose";
// const ExpensesModels = require("../models/Expenses.models");
// import ExpensesModels from "../models/Expenses.models";
// const Financial_goalModels = require("../models/Financial_goal.models");
// import Financial_goalModels from "../models/Financial_goal.models";


const createError = (message, statuscode, status = 'failed') => {
    const err = new Error(message);
    err.statusCode = statuscode;
    err.status = status;
    err.isOperational = true;

    return err;
}



export const AddIncome = async (req, res, next) => {


    const { source, amount, category, date } = req.body;

    if (!source || !amount || !category) {

        return next(createError("Fill the all the entry", 401));
    }

    if (amount <= 0) {
        return next(createError("Amount must be greater than zero.", 400));
    }


    try {


        const userId = req.user.userId;
        // Create a new income document
        console.log(req.ip)
        const income = new incomeModel({
            userId,
            type: "income",
            source,
            amount,
            category,
            date: date || new Date(), // Default to current date if not provided
        });

        // Check if income object is valid (this step is redundant as `new` won't fail)
        if (!income) {
            return next(createError("Failed to create transaction", 400));
        }

        // Save the income to the database
        await income.save();

        let savingsGoal = await SavingsGoal.findOne({ userId });

        if (!savingsGoal) {
            savingsGoal = new SavingsGoal({
                userId,
                goalAmount: 5000, // Default savings goal (adjust as needed)
                currentAmount: 0,
                deadline: new Date(new Date().setMonth(new Date().getMonth() + 6)), // Default 6-month deadline
            });
        }

        // ✅ Update savings (save 20% of the new income)
        savingsGoal.currentAmount += amount * 0.2;
        await savingsGoal.save();

        // Send success response
        res.status(201).json({
            message: "Income added successfully",
            data: income,
        });

    } catch (error) {

        next(error)

    }


}


export const getIncome = async (req, res, next) => {

    const userId = req.params.id; // Assuming the ID is passed in the URL as a route parameter

    if (!userId) {
        return next(createError("user ID is required", 400));
    }

    try {
        // Find the income document by ID
        const income = await incomeModel.find({ userId });

        // Check if income exists
        console.log(income.length)

        if (income.length == 0) {
            return next(createError("No transactions found", 401))
        }

        if (!income) {
            return next(createError("Income not found", 404));
        }

        // Send a success response
        res.status(200).json({
            message: "Income retrieved successfully",
            data: income,
        });
    } catch (error) {
        // Pass any unexpected errors to the error-handling middleware
        next(error);
    }
};


export const updateIncome = async (req, res, next) => {

    const { source, amount, category, date } = req.body;

    if (!source || !amount || !category) {

        return next(createError("Fill the all the entry", 401));
    }

    if (amount <= 0) {
        return next(createError("Amount must be greater than zero.", 400));
    }


    try {

        const Incomeid = req.params.Income_id;

        const incomeUpdate = await incomeModel.findByIdAndUpdate(
            Incomeid, // Find the document by ID
            { $set: { source, amount, category, date } }, // Fields to update
            { new: true, runValidators: true } // Return the updated document
        );

        if (!incomeUpdate) {
            return next(createError("Income entry not found.", 404));
        }

        res.status(200).json({
            success: true,
            message: "Income updated successfully.",
            data: incomeUpdate,
        });



    } catch (error) {
        next(error)
    }
}


export const DeleteIncome = async (req, res, next) => {

    const Incomeid = req.params.Income_id;

    try {

        if (!Incomeid) {
            return next(createError("Income Id required !", 404));
        }

        const DeleteIncome = await incomeModel.findByIdAndDelete(Incomeid);

        if (!DeleteIncome) {
            return next(createError("Income not delete!", 400));
        }

        res.status(200).json({ message: "Income deleted successfully" });



    } catch (error) {

        next(error)

    }

}


export const AddExpense = async (req, res, next) => {


    const { description, amount, category, date , type } = req.body;

    if (!description || !amount || !category || !type) {

        return next(createError("Fill the all the entry", 401));
    }

    if (amount <= 0) {
        return next(createError("Amount must be greater than zero.", 400));
    }


    try {


        const userId = req.user.userId;
        // Create a new expense document

        const Expense = new expenseModel({
            userId,
            type:"expense",
            description,
            amount,
            category,
            date: date || new Date(), // Default to current date if not provided
        });

        // Check if expense object is valid (this step is redundant as `new` won't fail)
        if (!Expense) {
            return next(createError("Failed to create Expense  transaction", 400));
        }

        // Save the income to the database
        await Expense.save();

        // Send success response
        res.status(201).json({
            message: "Expense added successfully",
            data: Expense,
        });

    } catch (error) {

        next(error)

    }

}


export const getExpense = async (req, res, next) => {

    const userId = req.params.id; // Assuming the ID is passed in the URL as a route parameter

    if (!userId) {
        return next(createError("user ID is required", 400));
    }

    try {
        // Find the income document by ID
        const Expense = await expenseModel.find({ userId });

        // Check if income exists
        console.log(Expense.length)

        if (Expense.length == 0) {
            return next(createError("No transactions found", 401))
        }

        if (!Expense) {
            return next(createError("Expense not found", 404));
        }

        // Send a success response
        res.status(200).json({
            message: "Expense retrieved successfully",
            data: Expense,
        });
    } catch (error) {
        // Pass any unexpected errors to the error-handling middleware
        next(error);
    }
};



export const updateExpense = async (req, res, next) => {

    const Expenseid = req.params.Expense_id;

    const { description, amount, category, date } = req.body;

    try {

        if (!Expenseid) {
            return next(createError('Expense Id not found ', 404))
        }

        const updateExpense = await ExpensesModels.findByIdAndUpdate(Expenseid, { $set: { description, amount, category, date } }, { new: true, runValidators: true })

        if (!updateExpense) {
            return next(createError("Expense not updated", 400));
        }


        res.status(200).json({ message: "Expense updated successfully", updateExpense })

    } catch (error) {
        next(error)
    }
}


export const DeleteExpense = async (req, res, next) => {

    const Expenseid = req.params.Expense_id;

    if (!Expenseid) {
        return next(createError('Expense Id not found ', 404))
    }

    try {

        const DeleteExpense = await ExpensesModels.findByIdAndDelete(Expenseid);

        if (!DeleteExpense) {
            return next(createError("Expense not delete ", 400));
        }

        res.status(200).json({ message: "Expense deleted successfully" });


    } catch (error) {
        next(error)
    }
}



export const AddBudget = async (req, res, next) => {

    console.log(req.body)

    const { type, amount, endDate, startDate } = req.body;

    if (!type || !amount || !endDate) {

        return next(createError("Fill the all the entry", 401));
    }

    if (amount <= 0) {
        return next(createError("Amount must be greater than zero.", 400));
    }


    try {


        const userId = req.user.userId;
        // Create a new Budget document


        const Budget = new budgetModels({
            userId,
            type,
            amount,
            startDate: startDate || new Date(), // Default to current date if not provided
            endDate,

        });

        // Check if Budget object is valid (this step is redundant as `new` won't fail)
        if (!Budget) {
            return next(createError("Failed to create Budget  transaction", 400));
        }

        // Save the income to the database
        await Budget.save();

        // Send success response 


        res.status(201).json({
            message: "Budget added successfully",
            data: Budget,
        });

    } catch (error) {

        next(error)

    }

}


export const getBudget = async (req, res, next) => {

    const userId = req.params.id; // Assuming the ID is passed in the URL as a route parameter

    if (!userId) {
        return next(createError("user ID is required", 400));
    }

    try {
        // Find the budget document by ID
        const budget = await budgetModels.find({ userId });

        // Check if budget exists
        // console.log(budget.length)

        if (budget.length == 0) {
            return next(createError("No budget found", 401))
        }

        if (!budget) {
            return next(createError("budget not found", 404));
        }

        // Send a success response
        res.status(200).json({
            message: "budget retrieved successfully",
            data: budget,
        });
    } catch (error) {
        // Pass any unexpected errors to the error-handling middleware
        next(error);
    }
};


export const updateBudget = async (req, res, next) => {
    try {
        const budgetId = req.params.Budget_id;
        const { type, amount, startDate, endDate } = req.body;

        if (!budgetId) {
            return next(createError(400, "Budget ID is required"));
        }

        // Ensure startDate and endDate are valid
        if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
            return next(createError(400, "End date must be after start date"));
        }

        // Update budget
        const updatedBudget = await budgetModels.findByIdAndUpdate(
            budgetId,
            { $set: { type, amount, startDate, endDate } },
            { new: true, runValidators: true, context: 'query' } // Ensure validation runs
        );

        if (!updatedBudget) {
            return next(createError(404, "Budget not found"));
        }

        res.status(200).json({
            message: "Budget updated successfully",
            data: updatedBudget
        });

    } catch (error) {
        next(error);
    }
};


export const DeleteBudget = async (req, res, next) => {

    const budgetId = req.params.Budget_id;


    try {

        if (!budgetId) {
            return next(createError(400, "Budget ID is required"));
        }

        const budget = await budgetModels.findByIdAndDelete(budgetId);

        if (!budget) {
            return next(createError("budget not found ", 404));
        }

        res.status(200).json({ message: "Budget deleted successfully" })

    } catch (error) {

        next(error)

    }

}





export const AddFinancialGoal = async (req, res, next) => {

    // console.log("Received Request Body:", req.body);

    const { name, targetAmount, savedAmount, deadline } = req.body;

    if (!name || !targetAmount || !savedAmount || !deadline) {

        return next(createError("Fill the all the entry", 401));
    }

    console.log(`targetAmount: ${targetAmount}, savedAmount: ${savedAmount}`);


    if (targetAmount <= 0) {
        return next(createError("Target Amount must be greater than zero.", 400));
    }


    const numTargetAmount = Number(targetAmount);
    const numSavedAmount = Number(savedAmount);



    if (numSavedAmount > numTargetAmount) {
        return next(createError("Saved amount cannot be greater than target amount. Try Again !", 401));
    }

    //   calculate the progress of goal in number  out of 10
    const progress_cal = ((savedAmount / targetAmount) * 100).toFixed(2)



    try {


        const userId = req.user.userId;


        const FinancialGoal = new financial_goal({
            userId,
            name,
            targetAmount,
            savedAmount,
            deadline,
            progress: progress_cal,

        });

        // Check if Budget object is valid (this step is redundant as `new` won't fail)
        if (!FinancialGoal) {
            return next(createError("Failed to create financial_goal entry", 400));
        }

        // Save the income to the database
        await FinancialGoal.save();

        // Send success response 


        res.status(201).json({
            message: "financial_goal added successfully",
            data: FinancialGoal,
        });

    } catch (error) {

        next(error)

    }

}


export const getFinancialGoal = async (req, res, next) => {

    const userId = req.params.id;

    if (!userId) {
        return next(createError("Provide User Id to get the Data", 401))
    }


    try {
        const FinancialGoal = await financial_goal.find({ userId });

        if (!FinancialGoal) {
            return next(createError("Not get the data ", 400))
        }

        if (FinancialGoal.length == 0) {
            return next(createError("No data Found of financial goal", 401))
        }

        res.status(200).json({ message: "fetched the financial Goal successfully...", FinancialGoal })

    } catch (error) {
        next(error)
    }

}


export const updateFinancialGoal = async (req, res, next) => {
    const f_goalid = req.params.Fid;

    const { name, targetAmount, savedAmount, deadline } = req.body;
    if (!name || !targetAmount || !savedAmount || !deadline) {

        return next(createError("Fill the all the entry", 401));
    }

    console.log(`targetAmount: ${targetAmount}, savedAmount: ${savedAmount}`);


    if (targetAmount <= 0) {
        return next(createError("Target Amount must be greater than zero.", 400));
    }


    const numTargetAmount = Number(targetAmount);
    const numSavedAmount = Number(savedAmount);



    if (numSavedAmount > numTargetAmount) {
        return next(createError("Saved amount cannot be greater than target amount. Try Again !", 401));
    }

    if (!f_goalid) {
        return next(createError("Financial goal ID is Required !", 400))
    }

    try {

        const progress_cal = ((savedAmount / targetAmount) * 100).toFixed(2)

        const updatefinancial_goal = await Financial_goalModels.findByIdAndUpdate(f_goalid,
            { $set: { name, targetAmount, savedAmount, deadline, progress: progress_cal } },
            { new: true, runValidators: true }
        )

        if (!updatefinancial_goal) {
            return next(createError("Financial goal not update ", 400))
        }

        res.status(200).json({ message: "financial goal updated successfully..." });



    } catch (error) {

        next(error)

    }

}


export const DeleteFinancial_goal = async (req, res, next) => {
    const f_goalid = req.params.Fid;
    if (!f_goalid) {
        return next(createError("financial goal Id is required ! ", 400))
    }
    try {

        const DeleteFinancial_goal = await Financial_goalModels.findByIdAndDelete(f_goalid);
        if (!DeleteFinancial_goal) {
            return next(createError("Financial goal not deleted", 400));
        }

        res.status(200).json({ message: "Financial goal Delete successfully" })

    } catch (error) {
        next(error)

    }
}



export const AddTrans = async (req, res, next) => {

    try {
        // const { source, description, amount, category, type } = req.body;
        const { name, amount, category ,type } = req.body;
        // if ((!source || source === "") && (!description || description === "")) {
        //     return next(createError("Either source or description is required.", 400));
        // }
        // const name = source || description;


        if (!name || !amount || !category || !type) {
            return next(createError('All fields are required.', 404));
        }

        // Validate 'type' value
        //   if (!["income", "expense"].includes(type)) {
        //     return next(createError("Category type must be either 'income' or 'expense'.", 400));
        //   }

        // Ensure amount is a valid number
        if (isNaN(amount)) {
            return res.status(400).json({ message: 'Amount must be a valid number.' });
        }
        const userId = req.user.userId;  // UserId from the middleware

        const existingTransaction = await TransactionModels.findOne({ userId, name, amount, category });

        if (existingTransaction) {
            return res.status(400).json({ message: "Duplicate transaction detected" });
        }

        const newTransaction = new TransactionModels({
            UserId: userId,  // Associate transaction with logged-in user
            name,
            type,
            amount,
            date: new Date().toISOString(),// Ensure date is stored as a Date object
            category
        });

        await newTransaction.save();

        res.status(201).json({ message: 'Transaction added successfully', transaction: newTransaction });



    } catch (error) {
        next(error)
    }
}






export const getTrans = async (req, res, next) => {

    const UserId = req.params.id;

    if (!UserId) {

        return next(createError("user Id is not entered", 401));

    }

    try {

        const Transactions = await TransactionModels.find({ UserId }).sort({ date: -1 }); // latest first by date

        if (!Transactions) {
            return next(createError("Transactions not fetched !", 404))
        }
        if (Transactions.length === 0) {
            return next(createError("Not found transactions !", 404))
        }



        res.status(200).json({ message: "Transactions retrieve successfully", Transactions });


    } catch (error) {
        next(error)

    }

}


// UPDATE Transaction
export const UpdateTrans = async (req, res, next) => {
  try {
    const { id } = req.params; // Transaction ID from URL
    const { source, description, name ,  amount, category, type } = req.body;

    // // At least source or description must exist
    // if ((!source || source === "") && (!description || description === "")) {
    //   return next(createError("Either source or description is required.", 400));
    // }
    // const name = source || description;

    if (!name || !amount || !category || !type) {
      return next(createError("All fields are required.", 400));
    }

    if (isNaN(amount)) {
      return res.status(400).json({ message: "Amount must be a valid number." });
    }

    const userId = req.user.userId;

    const transaction = await TransactionModels.findOneAndUpdate(
      { _id: id, UserId: userId }, // Ensure user can only update their own transaction
      {
        name,
        type,
        amount,
        category,
        date: new Date().toISOString(),
      },
      { new: true } // return updated doc
    );

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res
      .status(200)
      .json({ message: "Transaction updated successfully", transaction });
  } catch (error) {
    next(error);
  }
};

// DELETE Transaction
export const DeleteTrans = async (req, res, next) => {
  try {
    const { id } = req.params; // Transaction ID from URL
    const userId = req.user.userId;

    const transaction = await TransactionModels.findOneAndDelete({
      _id: id,
      UserId: userId,
    });

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res
      .status(200)
      .json({ message: "Transaction deleted successfully", transaction });
  } catch (error) {
    next(error);
  }
};


export const monthly_summary = async (req, res, next) => {
    try {
        // const userId = new mongoose.Types.ObjectId(req.params.userId); // Convert to ObjectId

        // Test if user has transactions before aggregation
        const userId = new mongoose.Types.ObjectId(req.params.userId);


        const testAggregation = await TransactionModels.aggregate([
            { $match: { UserId: userId } }, // Match user transactions

            {
                $project: {
                    date: 1,
                    amount: 1,
                    type: { $toLower: "$category" } // Normalize type field
                }
            }
        ]);

        console.log("Aggregation Test Output:", testAggregation);
        res.status(200).json({ testAggregation });

    } catch (error) {
        console.error("Error fetching monthly summary:", error);
        next(error);
    }
};






// add the category income or expense


export const addcategory = async (req, res, next) => {
    const { name, type } = req.body;
    const userId = req.user.userId;

    // Validate input
    if (!name || !type) {
        return next(createError("Category name and type are required.", 400));
    }

    // Validate 'type' value
    if (!["income", "expense"].includes(type)) {
        return next(createError("Category type must be either 'income' or 'expense'.", 400));
    }

    try {
        // Check if category already exists for this user
        const existing = await categoryModels.findOne({ name, type, userId });
        if (existing) return next(createError("Category already exists.", 409));

        const newCategory = new categoryModels({
            userId,  // Assuming userId is available on req.user
            name: name.trim(),
            type,
        });

        const savedCategory = await newCategory.save();

        return res.status(201).json(savedCategory);
    } catch (error) {
        return next(createError(error.message || "Failed to add category", 500));
    }
};



//  fetch all the category 


export const getCategories = async (req, res, next) => {
    const userId = req.user.userId;

    try {
        const categories = await categoryModels.find({ userId });
        return res.status(200).json(categories);
    } catch (error) {
        return next(createError(error.message || "Failed to fetch categories", 500));
    }
};


//  update the category


export const updateCategory = async (req, res, next) => {
    const userId = req.user.userId;
    const categoryId = req.params.cid;
    const { name, type } = req.body;

    // Validate
    if (!name || !type) {
        return next(createError("Name and type are required.", 400));
    }

    if (!["income", "expense"].includes(type)) {
        return next(createError("Invalid category type.", 400));
    }

    try {
        const category = await categoryModels.findOneAndUpdate(
            { _id: categoryId, userId },
            { name: name.trim(), type },
            { new: true }
        );

        if (!category) {
            return next(createError("Category not found or unauthorized", 404));
        }

        return res.status(200).json(category);
    } catch (error) {
        return next(createError(error.message || "Failed to update category", 500));
    }
};



//  delete category 
export const deleteCategory = async (req, res, next) => {
    const userId = req.user.userId;
    const categoryId = req.params.id;

    try {
        const category = await categoryModels.findOneAndDelete({ _id: categoryId, userId });

        if (!category) {
            return next(createError("Category not found or unauthorized", 404));
        }

        return res.status(200).json({ message: "Category deleted successfully" });
    } catch (error) {
        return next(createError(error.message || "Failed to delete category", 500));
    }
};






// export  {  AddIncome, getIncome, updateIncome, DeleteIncome, AddExpense, getExpense, AddBudget, getBudget, AddFinancialGoal, getFinancialGoal,updateFinancialGoal,  AddTrans, getTrans, monthly_summary, updateBudget, DeleteBudget, updateExpense, DeleteExpense , DeleteFinancial_goal };


// export default {

//     AddIncome,
//     getIncome,
//     updateIncome,
//     AddExpense,
//     getExpense,
//     AddBudget, // ✅ make sure it's listed here
//     getBudget,
//     AddFinancialGoal,
//     AddTrans,
//     getTrans,
//     getFinancialGoal,
//     monthly_summary,
//     updateBudget,
//     DeleteBudget,
//     updateExpense,
//     updateFinancialGoal,
//     DeleteFinancial_goal
//   };