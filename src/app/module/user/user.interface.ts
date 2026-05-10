export interface IUser {
  name: string;
  phoneNumber: string;
  profileImage: string;
  bio: string;
  role: string;
  email: string;
  otp: string;
  otpExpirity: Date;
  isVerified: boolean;
  isDeleted: boolean;
}
