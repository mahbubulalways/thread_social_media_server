import { StatusCodes } from "http-status-codes";
import catchAsync from "../../../utils/catchAsync";
import { ApplicationError } from "../../errors/ApplicationError";
import { ConversationService } from "./conversation.service";
import { sendResponse } from "../../../utils/sendResponse";

const createConversationController = catchAsync(async (req, res) => {
  const body = req.body;
  const result = await ConversationService.createConversationService(body);

  // if (!result) {
  //   throw new ApplicationError(
  //     StatusCodes.BAD_REQUEST,
  //     "Failed to process request. Please try again later.",
  //   );
  // } else {
  //   sendResponse(res, {
  //     success: true,
  //     statusCode: StatusCodes.OK,
  //     message:
  //       "OTP has been sent successfully. Please verify your account within 1 minute.",
  //   });
  // }
});

// LOAD CONVERSATION
const loadConversationController = catchAsync(async (req, res) => {
  const query = req.query as any;
  const user = req.user;
  const myId = user?._id;
  const result = await ConversationService.loadConversationService(query, myId);

  if (!result.conversationId) {
    throw new ApplicationError(
      StatusCodes.BAD_REQUEST,
      "Failed to process request. Please try again later.",
    );
  } else {
    sendResponse(res, {
      success: true,
      statusCode: StatusCodes.OK,
      message: "Conversations loaded successfully.",
      data: result,
    });
  }
});

// LOAD CHATS
const loadChattingPeopleController = catchAsync(async (req, res) => {
  const myId = req.user?._id;
  const result = await ConversationService.loadChattingPeopleService(myId);

  if (!result.length) {
    throw new ApplicationError(
      StatusCodes.BAD_REQUEST,
      "Failed to process request. Please try again later.",
    );
  } else {
    sendResponse(res, {
      success: true,
      statusCode: StatusCodes.OK,
      message: "Chats loaded successfully.",
      data: result,
    });
  }
});

export const ConversationController = {
  createConversationController,
  loadConversationController,
  loadChattingPeopleController,
};
