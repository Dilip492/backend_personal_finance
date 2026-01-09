// const UserModel = require('../models/user.models')
import UserModel from "../models/user.models.js"

// const bcryptjs = require('bcrypt')
import bcryptjs from "bcrypt"

// const jwt = require("jsonwebtoken")
import jwt from "jsonwebtoken"

import { OAuth2Client } from "google-auth-library";


import dotenv from "dotenv"
// import userModels from "../models/user.models.js";
dotenv.config()

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// import { initializeGoogleAuth } from "../googleauth.js"


 export const userCreate = async (req, res, next) => {


    const { name, email, password } = req.body;


    if (!name || !email || !password) {
        return res.status(401).json({ message: "Please provide all required credentials." });
    }


    try {

        const emailcheck = await UserModel.findOne({ email: email })
        if (emailcheck) {
            return res.status(401).json({ message: "Email already exists" });
        }

        const salt = await bcryptjs.genSalt(10)
        const hashpass = await bcryptjs.hash(password, salt)

        const user = new UserModel({ name, email, password: hashpass })

        await user.save();

        const payload = {
            userId: user._id
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET)
        res.cookie("token", token, { httpOnly: true, secure:true, sameSite: 'None' })
        res.status(200).json({ message: "user register successfully", userDetail: user })


    } catch (error) {

        next(error)

    }


}

export const userLogin = async (req, res , next) => {

    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(401).json({ message: "Please provide all required credentials." });
    }


    try {

        const user = await UserModel.findOne({ email: email })
        if (!user) {
            return res.status(401).json({ message: "Incorrect email and password" })

        }

        const storedPass = user.password;

        const checkpass =  await bcryptjs.compare(password, storedPass)
        if (!checkpass) {
            return res.status(400).json({ message: "Incorrect email and password" })
        }

        const payload = {
            userId:user._id
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET)

        res.cookie("token", token, { httpOnly: true, secure: true, sameSite: 'None' })
        res.status(200).json({ message: "user successfully logged In"})
        // , key:token
    } catch (error) {

       next(error)

    }


}



export const googleAuth = async (req, res, next) => {
  try {
    const { token } = req.body; // token comes from frontend
    if (!token) {
      return res.status(400).json({ message: "No token provided" });
    }

    // Verify Google token
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name } = payload;

    // Check if user exists
    let user = await UserModel.findOne({ email });
    if (!user) {
      // create new user (without password)
      user = new UserModel({
        name,
        email,
        password: null, // not needed for Google users
      });
      await user.save();
    }

    // Create JWT for your app
    const appToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Send token in cookie
    res.cookie("Key", appToken, {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    });

    res.status(200).json({
      message: "Google login successful",
      userDetail: user,
      key: appToken,
    });
  } catch (error) {
    console.error("Google auth error:", error);
    res.status(401).json({ error: "Invalid Google login" });
  }
};

// export const googleAuth = async (req, res, next) => {
//   try {
//     const { displayName, emails } = req.user;

//     if (!emails || emails.length === 0) {
//       return res.status(400).json({ message: "Google account has no email." });
//     }

//     const email = emails[0].value;

//     // 1. Check if user already exists
//     let user = await UserModel.findOne({ email });

//     if (!user) {
//       user = new UserModel({
//         name: displayName,
//         email: email,
//         password: null, // No password needed for Google login
//       });
//       await user.save();
//     }

//     // 2. Generate JWT
//     const payload = { userId: user._id };
//     const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });

//     // 3. Set cookie (httpOnly)
//     res.cookie("key", token,{
//       httpOnly: true,      // cannot be accessed by JS in frontend`
//       secure: true,        // cookie only sent over HTTPS
//       sameSite: "None",    // required for cross-site requests (React frontend + Node backend)
      
//     });

//     // 4. Send response
//     // res.status(200).json({
//     //   message: "Google login successful",
//     //   userDetail: user,
//     // });

//        return res.redirect("http://localhost:3000/login-success");


//   } catch (error) {
//     next(error);
//   }
// };

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
// export const googleAuth = async (req, res) => {
//   try {
//     const { token } = req.body; // Google ID token
//     const ticket = await client.verifyIdToken({
//       idToken: token,
//       audience: process.env.GOOGLE_CLIENT_ID,
//     });
//     const payload = ticket.getPayload();

//     // Get user info
//     const { email, name } = payload;

//     // Find or create user
//     let user = await userModels.findOne({ email });
//     if (!user) {
//       user = await userModels.create({ email, name });
//     }

//     // 🔑 Generate YOUR app’s JWT
//     const appToken = jwt.sign(
//       { userId: user._id },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     // Send back as cookie (better security) or in response
//     res.cookie("key", appToken, {
//       httpOnly: true,
//       secure: false, // true if using https
//       sameSite: "None",
//     });

//     res.json({ success: true, key: appToken, user });
//       //  return res.redirect("http://localhost:3000/login-success");

//   } catch (err) {
//     res.status(400).json({ error: "Invalid Google login" });
//   }
// };






// export const googleAuth = async (req, res) => {
//   try {
//     const { token } = req.body; // Google ID token

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

//     // Verify Google token
//     const ticket = await client.verifyIdToken({
//       idToken: token,
//       audience: process.env.GOOGLE_CLIENT_ID,
//     });

//     const payload = ticket.getPayload();
//     const googleId = payload.sub; // stable Google ID for the user
//     const email = payload.email;

//     // 🔑 Find or create user in DB
//     let user = await UserModel.findOne({ googleId });
//     if (!user) {
//       user = await UserModel.create({ email, googleId });
//     }

//     // Generate your own JWT
//     const myToken = jwt.sign(
//       { userId: user._id },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     // Send JWT as cookie
//     res.cookie("authToken", myToken, {
//       httpOnly: true,
//       secure: true,
//       sameSite: "strict",
//     });

//     // res.json({ success: true, user });
//        return res.redirect("http://localhost:3000/login-success");

//   } catch (err) {
//     console.error("Google login error:", err);
//     res.status(401).json({ success: false, message: "Google login failed" });
//   }
// };

