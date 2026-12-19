import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "CUSTOMER" | "SUPPORT" | "ADMINISTRATOR" | "SUPER_ADMINISTRATOR";
      status: "ACTIVE" | "SUSPENDED" | "DISABLED" | "PENDING_VERIFICATION";
    } & DefaultSession["user"];
  }

  declare module "next-auth/jwt" {
    interface JWT {
      id?: string;
      role?: "CUSTOMER" | "SUPPORT" | "ADMINISTRATOR" | "SUPER_ADMINISTRATOR";
      status?: "ACTIVE" | "SUSPENDED" | "DISABLED" | "PENDING_VERIFICATION";
    }
  }

  interface User {
    role?: "CUSTOMER" | "SUPPORT" | "ADMINISTRATOR" | "SUPER_ADMINISTRATOR";
    status?: "ACTIVE" | "SUSPENDED" | "DISABLED" | "PENDING_VERIFICATION";
  }
}
