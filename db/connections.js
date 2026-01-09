// const mongoose = require("mongoose")
import mongoose from "mongoose"

import dotenv from "dotenv"
dotenv.config();
// require('dotenv').config()


// const connectTodb = () => {

//     mongoose.connect(process.env.DATABASE_URL).then(() => {
//         console.log("Database connected ...")

//     }).catch((err) => {
//         console.log("error occurs", err.message)
//     })
// }

const connectTodb = async () => {

    try {

        await mongoose.connect(process.env.DATABASE_URL)

        console.log("Database connected .....")

    } catch (error) {

        console.log("Database connection error:", error.message);
        throw new Error("Database connection failed");

    }
}

export default connectTodb;