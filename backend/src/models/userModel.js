// /user Schema

import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";
import crypto from "node:crypto";
import { type } from "node:os";

const userSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required: [true, "Please enter your name"],
            // 
            trim: true,
            maxLength:[50, "your name cannot be longer than 50 characters"]
        },
        email:{
            type:String,
            required:[true, "Please enter email ID"],
            unique:true,
            lowercase:true,
            trim:true,
            validate:[validator.isEmail, "Please enter valid email address" ]
        },
        password:{
            type:String,
            required:[true, "Please enter email ID"],
            minlength:[6, "Your password must be longer than 6 characters "],
            select:false
        },
        passwordConfirm:{
           type:String,
           required:[true, "Please confirm email ID"],
           validate:{
            validator:function(el){
                return el=== this.password
            },
            message:"Passwords are not the same !"
           }
 
        },
        phoneNumber:{
            type:String,
            required:true,
            unique:true,
            trim:true
        },
        role:{
            type:String,
            enum:["user","admin"],
            default:"user"
        },
        avatar:{
            url:{type:String},
            public_id:{type:String}
        },
        passwordChangedAt:{
            type:Date
        },
        passwordResetToken:{
            type:String,
            select:false,
            index:true
        },
        passwordResetExpires:{
            type:String,
            select:false
        },

    },
    {timestamps:true}
)

// settings to not pass in response from server
userSchema.set("toJSON",{
    transform:function(doc,ret){
        delete ret.password;
        delete ret.passwordConfirm;
        delete ret.passwordChangedAt;
        delete ret.passwordResetExpires;
        delete ret.__v;
        return ret;
    }
})

// password logic

userSchema.pre("save",async function() {
    if(!this.isModified("password")) return;
    this.password =await bcrypt.hash(this.password,12)
    this.passwordConfirm = undefined
    // next();
})

// logic check

userSchema.methods.correctPassword =async function(candidatePassword, userPassword) {
    return await bcrypt.compare(candidatePassword,userPassword)
}

// 
userSchema.methods.changedPasswordAfter = function(JWTimestamp){
    if(this.passwordChangedAt){
        const changedTimeStamp = parseInt(
            this.passwordChangedAt.getTime()/1000,
            10
        );
        return JWTimestamp < changedTimeStamp
    }
    return false;
}

// forgot password
userSchema.methods.createPasswordResetToken= function(){
    const resetToken = crypto.randomBytes(32).toString("hex");
    this.passwordResetToken = crypto.createHash("sha256")
    .update(resetToken)
    .digest("hex");

    this.passwordResetExpires = Date.now() +10 *60 *1000;
    return resetToken;
}

const User = mongoose.models.user||mongoose.model("user", userSchema);
export{User};

