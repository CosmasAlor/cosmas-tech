"use server";

import bcrypt from "bcryptjs";
import { randomBytes, createHash } from "node:crypto";
import { z } from "zod";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/database/prisma";
import { signIn } from "@/lib/auth/config";
import { AuthError } from "next-auth";

const registerSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.email().transform((email) => email.toLowerCase()),
  password: z.string().min(10).max(128),
});

export async function registerCustomer(formData: FormData) {
  const parsed = registerSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    redirect("/register?error=invalid");
  }

  const existing = await prisma.user.findUnique({
    where: { email: parsed.data.email },
  });
  if (existing) {
    redirect("/register?error=exists");
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  await prisma.user.create({
    data: {
      email: parsed.data.email,
      passwordHash,
      role: "CUSTOMER",
      status: "PENDING_VERIFICATION",
      profile: {
        create: {
          firstName: parsed.data.firstName,
          lastName: parsed.data.lastName,
        },
      },
    },
  });

  redirect("/login?registered=1");
}

export async function loginCustomer(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect("/login?error=invalid");
    }
    throw error;
  }

  redirect("/dashboard");
}

export async function requestPasswordReset(formData: FormData) {
  const email = z.email().safeParse(String(formData.get("email") ?? "").toLowerCase());
  if (!email.success) {
    redirect("/forgot-password?error=invalid");
  }

  const user = await prisma.user.findUnique({ where: { email: email.data } });
  if (user) {
    const token = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    await prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      },
    });
  }

  redirect("/forgot-password?sent=1");
}
