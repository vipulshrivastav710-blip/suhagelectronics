import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { isAllowedAdminEmail } from "@/lib/adminAuth";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  useSecureCookies: process.env.NODE_ENV === "production",
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60,
  },
  pages: {
    signIn: "/admin/sign-in",
  },
  callbacks: {
    async signIn({ user, profile }) {
      const verifiedProfile =
        profile !== undefined &&
        profile !== null &&
        "email_verified" in profile &&
        profile.email_verified === true;

      return (
        isAllowedAdminEmail(user.email) &&
        verifiedProfile
      );
    },
  },
};
