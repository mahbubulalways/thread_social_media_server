import { StatusCodes } from "http-status-codes";
import catchAsync from "../../../utils/catchAsync";
import { ApplicationError } from "../../errors/ApplicationError";
import { AuthService } from "./auth.service";
import { sendResponse } from "../../../utils/sendResponse";

// / VERIFY OTP
const verifyOtpController = catchAsync(async (req, res) => {
  const { email, otp } = req.body;
  const result = await AuthService.verifyOtpService({ email, otp });
  if (!result) {
    throw new ApplicationError(
      StatusCodes.BAD_REQUEST,
      "Invalid OTP or request failed. Please try again.",
    );
  }
  sendResponse(res, {
    success: true,
    statusCode: StatusCodes.OK,
    message: "Account access successfully. You can now log in.",
    data: {
      token: result,
    },
  });
});

// RESEND OTP
const resendOtpController = catchAsync(async (req, res) => {
  const { email } = req.body;
  const result = await AuthService.resendOtpService(email);
  if (!result?._id) {
    throw new ApplicationError(
      StatusCodes.BAD_REQUEST,
      "Failed to resend OTP. Please try again later.",
    );
  }
  sendResponse(res, {
    success: true,
    statusCode: StatusCodes.OK,
    message:
      "A new verification code has been sent successfully. Please check your email.",
    data: {
      expiryTime: result?.otpExpirity,
    },
  });
});

export const AuthController = { verifyOtpController, resendOtpController };
