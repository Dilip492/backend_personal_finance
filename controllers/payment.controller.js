import { instance } from "../index.js"
import dotenv from "dotenv";
import crypto from "crypto"
dotenv.config();

export const checkout = async (req, res) => {

    const { amount } = req.body;

    try {

        const options = {
            amount: Number(amount * 100),
            currency: "INR",
            receipt: "receipt#1",

        };
        const order = await instance.orders.create(options);
        console.log(order);
        res.status(200).json({ success: true, order, key: process.env.RAZORPAY_KEY_ID })
    } catch (error) {
        console.log("error", error)
        res.status(501).json({ message: "Internal server error " })
    }



};


export const payemntVerification = async (req, res) => {

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const secret = process.env.RAZORPAY_KEY_SECRET;
    try {

        const generated_signature = crypto
            .createHmac("sha256", secret)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest("hex");


        console.log("sign", razorpay_signature)
        console.log("generate ", generated_signature)

        if (generated_signature === razorpay_signature) {
        //    return  res.redirect(`http://localhost:3000/payment?refrence=${razorpay_payment_id}`);
        return res.status(200).json({success:true , Url:`http://localhost:3000/payment?refrence=${razorpay_payment_id}`})
        } else {
            res.status(400).json({ success: false, message: "Payment verification failed" });
        }




    } catch (error) {
        console.log("error", error)
        res.status(501).json({ message: "Internal server error " })
    }


};