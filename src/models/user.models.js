import mongoose , {Schema} from "mongoose";
import bcrypt from "bcrypt";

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

export const User = mongoose.model("User", userSchema);