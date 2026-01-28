import mongoose , {Schema} from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const userSchema = new Schema(
    {
        avatar: {
            type: {
                url: String,
                localPath: String
            },
            default:{
                url:`https://placehold.co/200x200`,
                localPath: ""
            }
        },

        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        fullName: {
           type: String,
           trim: true 
        },

        password: {
            type: String,
            required: [true , "Password is required"]
        },

        isEmailVerified: {
            type: Boolean,
            default: false
        },

        refreshToken: {
            type: String
        },

        forgotPasswordToken: {
            type : String
        },

        forgotPasswordExpiry: {
            type: Date
        },

        emailVerificationToken: {
            type : String
        },

        emailVerificationExpiry: {
            type: Date
        }
    },{
        timestamps: true
    }
);

// 1. Encrypt password before saving
userSchema.pre("save", async function (next) {
    // If password field hasn't been modified, skip hashing
    if (!this.isModified("password")) return next();

    // Hash the password with 10 rounds of salt
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// 2. Add a custom method to compare passwords
userSchema.methods.isPasswordCorrect = async function (password) {
    // Returns true if password matches, false if not
    return await bcrypt.compare(password, this.password);
};

// 3. Generate Access Token (Holds more data, short life)
userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    );
};

// 4. Generate Refresh Token (Holds less data, long life)
userSchema.methods.generateRefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    );
};

// temporary token for email verification etc
userSchema.methods.generateTemporaryToken = function () {
    
   const unHashedToken = crypto.randomBytes(20).toString("hex")

   const hashedToken = crypto
                       .createHash("sha256")
                       .update(unHashedToken)
                       .digest("hex")

   const tokenExpiry = Date.now() + (20*60*1000) 
   
   return { unHashedToken , hashedToken , tokenExpiry}
};

export const User = mongoose.model("User", userSchema);