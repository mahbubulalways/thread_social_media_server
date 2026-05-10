import mongoose, { Schema, model } from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    participants: {
      type: [Schema.Types.ObjectId],
      ref: "User",
      required: true,
      index: true,
    },

    type: {
      type: String,
      enum: ["single", "group"],
      required: true,
    },

    name: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    adminId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    lastMessage: {
      text: {
        type: String,
        default: "",
      },
      senderId: {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
      createdAt: {
        type: Date,
      },
    },
  },
  {
    timestamps: true,
  },
);

conversationSchema.index({ participants: 1, type: 1 });

const ConversationModel = model("Conversation", conversationSchema);

export default ConversationModel;
