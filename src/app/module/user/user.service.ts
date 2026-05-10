import { StatusCodes } from "http-status-codes";
import { ApplicationError } from "../../errors/ApplicationError";
import { IUser } from "./user.interface";
import { UserModel } from "./user.model";
import { jwtHelper } from "../../../utils/jwtHelper";
import { Config } from "../../../config";
import { generateOtpWithExpiry } from "../../../utils/generateOtpWithExpiry";
import { nodemailerEmailSender } from "../../../utils/nodemailer";
import { otpEmailTemplate } from "../../../templete/otpEmailTemplate";

const joinUserService = async (payload: IUser) => {
  console.log(payload);
  const isExists = await UserModel.findOne({
    $or: [{ email: payload?.email }, { phoneNumber: payload?.phoneNumber }],
  });
  const otpData = generateOtpWithExpiry();

  if (isExists) {
    isExists.otp = otpData.otp;
    isExists.otpExpirity = otpData.expiryTime;
    isExists.isVerified = false;

    await isExists.save();

    await nodemailerEmailSender.sendMail({
      receiver: isExists.email,
      subject: "Your OTP Verification Code",
      html: otpEmailTemplate(otpData.otp),
    });

    return isExists;
  }

  const newUser = await UserModel.create({
    ...payload,
    otp: otpData.otp,
    otpExpirity: otpData.expiryTime,
    isVerified: false,
  });

  await nodemailerEmailSender.sendMail({
    receiver: newUser.email,
    subject: "Your OTP Verification Code",
    html: otpEmailTemplate(otpData.otp),
  });

  return newUser;
};

// GET MATCH USERS

type TContact = {
  name: string;
  phone: string;
};

const getMatchUsersService = async (contacts: TContact[]) => {
  if (!contacts?.length) {
    return [];
  }

  // phone map তৈরি (phone -> name)
  const contactMap = new Map<string, string>();

  contacts.forEach((c) => {
    contactMap.set(c.phone, c.name);
  });

  const phoneNumbers = contacts.map((c) => c.phone);

  const users = await UserModel.find({
    phoneNumber: { $in: phoneNumbers },
    isDeleted: false,
  }).select("-otp -otpExpirity");

  // 🔥 add nameYourPhone field
  const result = users.map((user) => ({
    ...user.toObject(),
    nameYourPhone: contactMap.get(user.phoneNumber) || null,
  }));

  return result;
};

// GET SINGLE USER
const getSingleUserService = async (_id: string) => {
  const result = await UserModel.findById(_id);
  return result;
};

export const UserService = {
  joinUserService,
  getMatchUsersService,
  getSingleUserService,
};
