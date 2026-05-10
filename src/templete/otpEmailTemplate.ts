export const otpEmailTemplate = (otp: string) => {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px; background: #f6f6f6;">
      <div style="max-width: 500px; margin: auto; background: #ffffff; padding: 20px; border-radius: 10px;">
        
        <h2 style="text-align: center; color: #333;">Your OTP Code</h2>
        
        <p style="font-size: 16px; color: #555;">
          Use the following OTP to verify your account. This code will expire in <b>1 minute</b>.
        </p>

        <div style="text-align: center; margin: 20px 0;">
          <span style="
            font-size: 28px;
            letter-spacing: 5px;
            font-weight: bold;
            background: #000;
            color: #fff;
            padding: 10px 20px;
            border-radius: 8px;
            display: inline-block;
          ">
            ${otp}
          </span>
        </div>

        <p style="font-size: 14px; color: #999;">
          If you didn't request this, you can ignore this email.
        </p>

      </div>
    </div>
  `;
};
