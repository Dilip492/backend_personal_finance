import express from "express"
// const { checkout } = require('../controllers/payment.controller')
import { checkout, payemntVerification } from "../controllers/payment.controller.js"

const router = express.Router();


router.post('/checkout', checkout)
router.post('/paymentVerification', payemntVerification)




export default router;