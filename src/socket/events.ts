import { Server, Socket } from "socket.io";
import ConversationModel from "../app/module/conversation/conversation.model";
import MessageModel from "../app/module/message/message.model";
import { ApplicationError } from "../app/errors/ApplicationError";
import { StatusCodes } from "http-status-codes";

// SOCKET EVENTS
export async function socketEvents(socket: Socket, io: Server) {
  //? USER JOIN THE SYSTEM
  socket.on("join_user", (userId) => {
    socket.join(userId);
    console.log(`User joined room: ${userId}`);
  });

  //? 🔵 CHAT ROOM JOIN (IMPORTANT)
  socket.on("join_room", (payload) => {
    socket.join(payload?.conversationId);
    console.log(payload?.conversationId);
    console.log(`Joined conversation: ${payload?.conversationId}`);
  });

  // MESSAGE SEND
  socket.on("message", async (payload) => {
    //  FIND THE CONVERSATION OR IF NOT EXIST THEN CREATE
    let conversation = await ConversationModel.findOne({
      participants: {
        $all: [payload.senderId, payload.receiverId],
      },
      type: "single",
    });

    if (!conversation) {
      conversation = await ConversationModel.create({
        participants: [payload.senderId, payload.receiverId],
        type: "single",
      });
    }

    // MESSAGE CREATION
    const message = await MessageModel.create({
      conversationId: conversation?._id,
      senderId: payload.senderId,
      content: payload.text,
      type: "text",
    });

    const roomId = conversation?._id.toString();
    if (!roomId) {
      throw new ApplicationError(
        StatusCodes.NOT_FOUND,
        "Conversation not found.",
      );
    }

    conversation.lastMessage = {
      text: payload.text,
      senderId: message.senderId,
      createdAt: message.createdAt,
    };

    await conversation.save();
    console.log(conversation);
    socket.join(roomId);
    io.to(roomId).emit("receive_message", message);
  });
}
