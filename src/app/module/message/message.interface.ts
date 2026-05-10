import { Types } from "mongoose";

export interface IMessage {
  _id: string;

  conversationId: Types.ObjectId;

  senderId: Types.ObjectId;

  type: "text" | "image" | "voice" | "video" | "file" | "link";

  content: string;

  mediaUrl?: string;

  link?: string;

  duration?: number;

  seenBy: string[];

  removeFromEveryOne?: boolean;
  removeFromMe?: boolean;

  isDeleted?: boolean;

  createdAt: Date;
  updatedAt: Date;
}
