import mongoose from "mongoose";
import MessageModel from "../message/message.model";
import { IConversation } from "./conversation.interface";
import ConversationModel from "./conversation.model";

const createConversationService = async (payload: IConversation) => {
  console.log(payload);
};
const loadConversationService = async (
  query: {
    idType: string;
    id: string;
  },
  myId: string,
) => {
  // IF USER OPEN INBOX  VIA USER ID THEN FIND CON USER ID AND MY ID

  console.log(query.id);
  console.log(myId);
  const userA = new mongoose.Types.ObjectId(query.id);
  const userB = new mongoose.Types.ObjectId(myId);
  let conversation;
  if (query.idType === "user") {
    conversation = await ConversationModel.findOne({
      participants: { $size: 2 },
      $expr: {
        $setEquals: ["$participants", [userA, userB]],
      },
      type: "single",
    });
  } else if (query.idType === "conversation") {
    conversation = await ConversationModel.findById(query.id);
  }

  const messages = await MessageModel.find({
    conversationId: conversation?._id,
  }).sort({ createdAt: 1 });
  console.log(messages);
  return {
    messages,
    conversationId: conversation?._id,
  };
};

// LOADING CHATTING PEROPLE
const loadChattingPeopleService = async (_id: string) => {
  const conversations = await ConversationModel.find({
    participants: { $in: [_id] },
  })
    .populate("participants", "phoneNumber profileImage name")
    .sort({ updatedAt: -1 });

  const result = conversations.map((conv: any) => {
    const obj = conv.toObject();

    const otherUser = obj.participants.find(
      (p: any) => p._id.toString() !== _id,
    );

    delete obj.participants;

    return {
      ...obj,
      participant: otherUser || null,
    };
  });
  console.log(result);
  return result;
};

export const ConversationService = {
  createConversationService,
  loadConversationService,
  loadChattingPeopleService,
};
