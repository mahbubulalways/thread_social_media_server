import mongoose, { Schema, model } from "mongoose";
import { IMessage } from "./message.interface";

const messageSchema = new Schema<IMessage>(
  {
    conversationId: {
      type: Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
      index: true,
    },

    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    type: {
      type: String,
      enum: ["text", "image", "voice", "video", "file", "link"],
      required: true,
    },

    content: {
      type: String,
      default: "",
    },

    mediaUrl: {
      type: String,
      default: "",
    },

    link: {
      type: String,
      default: "",
    },

    duration: {
      type: Number,
      default: null,
    },

    seenBy: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    removeFromEveryOne: {
      type: Boolean,
      default: false,
    },

    removeFromMe: {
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

/* ================= INDEXING (IMPORTANT FOR CHAT PERFORMANCE) ================= */
messageSchema.index({ conversationId: 1, createdAt: -1 });
messageSchema.index({ senderId: 1 });

const MessageModel = model<IMessage>("Message", messageSchema);

export default MessageModel;
