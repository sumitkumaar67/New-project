import bcrypt from "bcrypt";
import mongoose from "mongoose";

const Schema = mongoose.Schema;

const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            select: false,
        },

        role: {
            type: String,
            enum: ["student", "mentor", "admin"],
            default: "student",
        },

        exam: {
            type: String,
            enum: ["Jee", "Ioe", "Compex", "Neet", "Cee", "All", "None"],
            default: "None",
        },

        isApproved: {
            type: Boolean,
            default: function () {
                return this.role === "student";
            },
        },
    },
    {
        timestamps: true,
    }
);

// Password hashing middleware
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

// Password comparison method
userSchema.methods.comparePassword = function (plainPassword) {
    return bcrypt.compare(plainPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;