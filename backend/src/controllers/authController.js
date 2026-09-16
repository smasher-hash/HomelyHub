// import {user} from "../models/userModel.js";
// import jwt from "jsonwebtoken";
// import crypto from "node:crypto";
// import imagekit from "../utils/ImagekitIO.js";
// import { sendMail, forgotPasswordMailGenContent } from "../utils/mail.js";
// import {signinToken, createSendToken, defaultAvatarUrl, filterObj} from "../utils/token.js";


// // signup
// const signup= async(req,res)=>{
//     try{
//        const newUser=await user.create({
//         name:req.body.name,
//         email:req.body.email,
//         phoneNumber:req.body.phoneNumber,
//         password:req.body.password,
//         passwordConfirm:req.body.passwordConfirm,
//         avatar:{url:req.body.avatar || defaultAvatarUrl(req.body.name)}
//          });

//          createSendToken(newUser, 201, res);
//     }catch(error){
//         // const duplicateField=Object.keys(error.keyPattern || {})[0];
//         // const message=duplicateField ? `An account with that ${duplicateField} already exists` : `Invalid input data`;
//        res.status(400).json({message:error.message});
//     }
// }


// // login 
// const login = async(req,res)=>{
//     try{
//         const {email,password}=req.body;
//         if(!email || !password){
//             throw new Error("Please provide email and password");
//         }
//         const user = await user.findOne({email}).select("+password");
//         if(!user || !(await user.correctPassword(password, user.password))){
//             throw new Error("Incorrect email or password");
//         }
//         createSendToken(user, 200, res);
//     }catch(error){
//         res.status(401).json({
//             status:"fail",
//             message:error.message
//         })
//     }
// }

// export {signup,login};


import { user as User } from "../models/userModel.js";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import imagekit from "../utils/ImagekitIO.js";
import { sendMail, forgotPasswordMailGenContent } from "../utils/mail.js";
import {
    signinToken,
    createSendToken,
    defaultAvatarUrl,
    filterObj
} from "../utils/token.js";


// signup
const signup = async (req, res) => {
    try {
        const newUser = await User.create({
            name: req.body.name,
            email: req.body.email,
            phoneNumber: req.body.phoneNumber,
            password: req.body.password,
            passwordConfirm: req.body.passwordConfirm,
            avatar: {
                url: req.body.avatar || defaultAvatarUrl(req.body.name)
            }
        });

        createSendToken(newUser, 201, res);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            throw new Error("Please provide email and password");
        }

        const foundUser = await User
            .findOne({ email })
            .select("+password");

        if (
            !foundUser ||
            !(await foundUser.correctPassword(
                password,
                foundUser.password
            ))
        ) {
            throw new Error("Incorrect email or password");
        }

        createSendToken(foundUser, 200, res);

    } catch (error) {
        res.status(401).json({
            status: "fail",
            message: error.message
        });
    }
};


// protect

const protect = async(req,res,next)=>{
    try{
       let token;
       if(
        req.headers.authorization && req.headers.authorization.startsWith("Bearer")
       ) {
            token = req.headers.authorization.split(" ")[1];
       }else if(req.cookies.jwt && req.cookies.jwt !== "loggedout"){
            token = req.cookies.jwt;
       }

    //    no token so stop here
    if(!token){
        throw new Error("You are not logged in! Please log in to get access.");
    }

    // token is real?
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    

   // token is real but user still exists? 
   const currentUser = await User.findById(decoded.id);
   if(!currentUser){
    throw new Error("The user belonging to this token does no longer exist.");
   };

//    
if(currentUser.changedPasswordAfter(decoded.iat)){
    throw new Error("User recently changed password! Please log in again.");
};

// all checks passed
req.user = currentUser;
next();
    }
    
    catch(error){
        res.status(401).json({
            status:"fail",
            message: error.message
        });
    }
}

export { signup, login, protect};