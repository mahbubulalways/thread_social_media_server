import { StatusCodes } from "http-status-codes";
import catchAsync from "../../../utils/catchAsync";
import { ApplicationError } from "../../errors/ApplicationError";
import { UserService } from "./user.service";
import { sendResponse } from "../../../utils/sendResponse";

const joinUserController = catchAsync(async (req, res) => {
  const body = req.body;

  const result = await UserService.joinUserService(body);

  if (!result?._id) {
    throw new ApplicationError(
      StatusCodes.BAD_REQUEST,
      "Failed to process request. Please try again later.",
    );
  } else {
    sendResponse(res, {
      success: true,
      statusCode: StatusCodes.OK,
      message:
        "OTP has been sent successfully. Please verify your account within 1 minute.",
      data: {
        email: result?.email,
      },
    });
  }
});

// GET MATCH USERS
const getMatchUsersController = catchAsync(async (req, res) => {
  const body = req.body;
  const result = await UserService.getMatchUsersService(body);
  if (result?.length === 0) {
    sendResponse(res, {
      success: true,
      statusCode: StatusCodes.OK,
      message: "No user found.............",
      data: [],
    });
  }

  sendResponse(res, {
    success: true,
    statusCode: StatusCodes.OK,
    message: "user found",
    data: result,
  });
});

// GET SINGLE USER
const getSingleUserController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await UserService.getSingleUserService(id as string);
  if (!result) {
    throw new ApplicationError(StatusCodes.NOT_FOUND, "Not found");
  }

  sendResponse(res, {
    success: true,
    statusCode: StatusCodes.OK,
    message: "user found",
    data: result,
  });
});

export const UserController = {
  joinUserController,
  getMatchUsersController,
  getSingleUserController,
};
