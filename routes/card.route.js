import express from "express"
import { AddCard, DeleteCard, getCard, updateCard } from "../controllers/card.controller.js";

const router = express.Router();


router.post("/addcard", AddCard)
router.get("/getcard", getCard)
router.patch("/updatecard/:id", updateCard)
router.delete("/delete/:id", DeleteCard)



export default router;