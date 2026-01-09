// const express = require("express")
import express from "express"


const router = express.Router();



// const { userCreate } = require("../controllers/user.controller")
import { googleAuth, userCreate , userLogin} from "../controllers/user.controller.js"
// const { userLogin } = require("../controllers/user.controller")
// const { financeCreate } = require("../controllers/finance.controller")


router.post("/register", userCreate);
router.post("/login", userLogin);
router.post("/google", googleAuth);


export default router;