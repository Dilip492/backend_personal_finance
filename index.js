

import express from "express"
// const cors = require("cors")
import cors from "cors"
// const connectTodb = require('./db/connections')
import connectTodb from "./db/connections.js"
// const ErrorHandler = require("./utils/ErrorHandler")
import ErrorHandler from "./utils/ErrorHandler.js"
// const isAuthorized = require("./middleware/isAuthorized.middleware")
import isAuthorized from "./middleware/isAuthorized.middleware.js"
// const cookieParser = require('cookie-parser')
import cookieParser from "cookie-parser"
// const Razorpay = require("razorpay")
import Razorpay from "razorpay"
import dotenv from 'dotenv'

import userRoute from "./routes/user.route.js"
import financeRoute from "./routes/finance.route.js"
import paymentRoute from "./routes/payment.route.js"
import cardRoute from "./routes/card.route.js"
import passport from "passport"

import { googleAuth } from "./controllers/user.controller.js"

import { initializeGoogleAuth } from "./googleauth.js";

const app = express()
const Port = 8000;

dotenv.config()



connectTodb();

app.use(express.json({
    limit: '10kb',
    strict: true,
    type: 'application/json'
}))


const corsOptions = {
    origin: process.env.CORS_URL, // Allow requests only from this origin
    methods: ["GET", "POST", "PUT", "DELETE"],    // Allow specific methods if needed
    allowedHeaders: ["Content-Type", "Authorization"], // Allow specific headers
    credentials: true, // Use 'credentials' instead of 'Credential'
};


app.use(cors(corsOptions))
app.use(cookieParser())




// app.use(passport.initialize());
// app.use(passport.session());
app.use('/api', userRoute);
app.use('/api2', financeRoute);
app.use('/api3', paymentRoute);
app.use('/api4', cardRoute);
// app.use('/api4', cardRoute);

// initializeGoogleAuth();

// Routes
// app.get("/", (req, res) => {
//     res.send(`<a href="/auth/google">Sign in with Google</a>`);
// });

// Google auth route
// Google auth route
// app.get("/auth/google",
//   passport.authenticate("google", { scope: ["profile", "email"], session: false })
// );

// app.get(
//   "/auth/google/callback",
//   passport.authenticate("google", { failureRedirect: "/", session: false }),
//   googleAuth 
// );

app.get('/', (req, res) => {
    res.send("hello server.....")
})


export const instance = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });

app.get("/protected", isAuthorized, (req, res) => {
  res.status(200).json({
    authenticated: true,
    user: req.user
  });
});

app.get('/logout', isAuthorized, (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: true,
        sameSite: "None",
        path: "/",
    });


    res.status(200).json({ message: "Logged out successfully" })
})


app.all("*", (req, res, next) => {

    const err = new Error(`can't find ${req.originalUrl} on this server`)
    err.statusCode = 404;
    err.status = "Not Found ! "
    err.isOperational = true;

    next(err);


})




app.use(ErrorHandler)



app.listen(Port, () => {
    console.log(`Example app listening on port : ${Port}`)
})

