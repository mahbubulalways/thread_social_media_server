export interface IConversation {
  participants: string[]; // userId list
  isGroup: boolean;

  // for group chat
  groupName?: string;
  groupImage?: string;
  admin?: string;

  // last message preview
  lastMessage?: string;
  lastMessageAt?: Date;

  // optional meta
  createdAt: Date;
  updatedAt: Date;
}
