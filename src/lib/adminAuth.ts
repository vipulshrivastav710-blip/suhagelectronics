export const ALLOWED_ADMIN_EMAIL = "vipulshrivastav710@gmail.com";

export function isAllowedAdminEmail(
  email: string | null | undefined
): email is string {
  return email?.trim().toLowerCase() === ALLOWED_ADMIN_EMAIL;
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID &&
      process.env.GOOGLE_CLIENT_SECRET &&
      process.env.NEXTAUTH_SECRET &&
      process.env.NEXTAUTH_URL
  );
}
