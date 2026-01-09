// const jwt = require('jsonwebtoken')
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()


const createError = (message, statusCode, status = 'fail') => {
    const error = new Error(message);
    error.statusCode = statusCode;
    error.status = status;
    error.isOperational = true;
    return error;
};

const isAuthorized = (req, res, next) => {

    console.log("checking authorization")


    const token = req.cookies.token;
    // console.log("check token" , token)

    if (!token) {

        console.log("No token provided")
        // res.redirect("/login");
        return next(createError('No token provided, access denied', 403));

    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decode) => {
        if (err) {
            // res.redirect("/login")  
            return next(createError('Invalid or expired token', 401));
        }

        console.log("Token verified successfully")
        req.user = decode

        console.log(decode)


        next();
    });

};


export default isAuthorized;