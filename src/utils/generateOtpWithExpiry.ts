export function generateOtpWithExpiry() {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const expiryTime = new Date(Date.now() + 60 * 1000);

  return {
    otp,
    expiryTime,
  };
}
