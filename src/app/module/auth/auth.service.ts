import { StatusCodes } from "http-status-codes";
import { ApplicationError } from "../../errors/ApplicationError";
import { UserModel } from "../user/user.model";
import { jwtHelper } from "../../../utils/jwtHelper";
import { Config } from "../../../config";
import { generateOtpWithExpiry } from "../../../utils/generateOtpWithExpiry";
import { nodemailerEmailSender } from "../../../utils/nodemailer";
import { otpEmailTemplate } from "../../../templete/otpEmailTemplate";

// VERIFY
const verifyOtpService = async ({
  email,
  otp,
}: {
  email: string;
  otp: string;
}) => {
  const user = await UserModel.findOne({ email });
  if (!user) {
    return null;
  }

  if (user.otp !== otp) {
    throw new ApplicationError(
      StatusCodes.BAD_REQUEST,
      "The OTP you entered is incorrect. Please check the code and try again.",
    );
  }

  const isExpired = new Date() > user.otpExpirity;
  if (isExpired) {
    throw new ApplicationError(
      StatusCodes.BAD_REQUEST,
      "This verification code has expired. Please request a new OTP and try again.",
    );
  }
  // verify user
  user.isVerified = true;
  user.otp = "";
  user.otpExpirity = null as any;

  await user.save();

  const tokeninfo = {
    email: user?.email,
    phoneNumber: user?.phoneNumber,
    _id: user?._id,
  };

  const token = await jwtHelper.generateToken(
    tokeninfo,
    Config.TOKEN_SECRET as string,
    "360D",
  );
  return token;
};

// RESEND OTP
const resendOtpService = async (email: string) => {
  const user = await UserModel.findOne({ email });
  if (!user) {
    return null;
  }

  const otpData = generateOtpWithExpiry();
  user.otp = otpData.otp;
  user.otpExpirity = otpData.expiryTime;
  await user.save();
  await nodemailerEmailSender.sendMail({
    receiver: user.email,
    subject: "Your New Verification Code",
    html: otpEmailTemplate(otpData.otp),
  });

  return user;
};

export const AuthService = {
  verifyOtpService,
  resendOtpService,
};
