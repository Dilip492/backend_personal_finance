// const express = require("express")
import express from "express"


const router = express.Router();
// const isAuthorized = require('../middleware/isAuthorized.middleware')
import isAuthorized from "../middleware/isAuthorized.middleware.js";

// const { financeCreate, getIncome, updateIncome, AddExpense, getExpense, AddBudget, getBudget, AddFinancialGoal, AddTrans, getTrans, getFinancialGoal, monthly_summary, updateBudget, DeleteBudget, updateExpense, updateFinancialGoal, DeleteFinancial_goal } = require("../controllers/finance.controller")
// import { financeCreate, getIncome, updateIncome, AddExpense, getExpense, AddBudget, getBudget, AddFinancialGoal, AddTrans, getTrans, getFinancialGoal, monthly_summary, updateBudget, DeleteBudget, updateExpense, updateFinancialGoal, DeleteFinancial_goal } from "../controllers/finance.controller.js"
import {
    AddIncome,
    getIncome,
    updateIncome,
    AddExpense,
    getExpense,
    AddBudget, // ✅ make sure it's listed here
    getBudget,
    AddFinancialGoal,
    AddTrans,
    getTrans,
    getFinancialGoal,
    monthly_summary,
    updateBudget,
    DeleteBudget,
    updateExpense,
    updateFinancialGoal,
    DeleteFinancial_goal,
    addcategory,
    getCategories,
    updateCategory,
    deleteCategory,
    UpdateTrans,
    DeleteTrans

} from "../controllers/finance.controller.js"
import categoryModels from "../models/Category.models.js";
// const { getFinanceRecord } = require("../controllers/finance.controller")
// import { getFinanceRecord } from "../controllers/finance.controller.js";
// const { updateFinance } = require("../controllers/finance.controller")
// import { updateFinance } from "../controllers/finance.controller.js";

// const { AddIncome } = require("../controllers/finance.controller")
// import { AddIncome } from "../controllers/finance.controller.js";





//  Income Routes

router.post('/income', isAuthorized, AddIncome)
router.get('/getIncome/:id', isAuthorized, getIncome)
router.put('/updateIncome/:Income_id', isAuthorized, updateIncome)
router.delete('/deleteIncome/:Income_id', isAuthorized, updateIncome)


//  Expenses Routes

router.post('/expense', isAuthorized, AddExpense)
router.get('/getExpense/:id', isAuthorized, getExpense)
router.put('/updateExpense/:Expense_id', isAuthorized, updateExpense)
router.delete('/deleteExpense/:Expense_id', isAuthorized, updateExpense)


// Budget Routes

router.post('/budget', isAuthorized, AddBudget)
router.get('/getBudget/:id', isAuthorized, getBudget)
router.put('/updateBudget/:Budget_id', isAuthorized, updateBudget)
router.delete('/deleteBudget/:Budget_id', isAuthorized, DeleteBudget)


// financial goals Routes 

router.post('/financialgoal', isAuthorized, AddFinancialGoal)
router.get('/getfinancialgoal/:id', isAuthorized, getFinancialGoal)
router.put('/updateFinancialgoal/:Fid', isAuthorized, updateFinancialGoal)
router.delete('/deleteFinancialgoal/:Fid', isAuthorized, DeleteFinancial_goal)


// Transactions

router.post('/transactions', isAuthorized, AddTrans)
router.get('/getTrans/:id', isAuthorized, getTrans)
router.put('/updateTrans/:id', isAuthorized, UpdateTrans)
router.delete('/deleteTrans/:id', isAuthorized, DeleteTrans)


router.get('/monthly-summary/:userId', isAuthorized, monthly_summary)



//  user income and expense category 

router.post('/category' , isAuthorized , addcategory)
router.get('/getcategory' , isAuthorized , getCategories)
router.put('/updatecategory/:cid' , isAuthorized , updateCategory)
router.delete('/removecategory' , isAuthorized , deleteCategory)


export default router;
