import mongoose, { model } from "mongoose";
import { IUser } from "./user.interface";

const userSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: false,
    },
    phoneNumber: {
      type: String,
      required: true,
      unique: true,
    },

    profileImage: {
      type: String,
      required: false,
    },
    bio: {
      type: String,
      required: false,
    },
    role: {
      type: String,
      default: "user",
      enum: ["user", "admin"],
    },
    email: {
      type: String,
      required: true,
      unique: true,
      sparse: true,
    },
    otp: {
      type: String,
      required: false,
    },

    otpExpirity: {
      type: Date,
      required: false,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export const UserModel = model<IUser>("User", userSchema);
