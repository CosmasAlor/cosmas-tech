"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/database/prisma";
import { signIn } from "@/lib/auth/config";
import { AuthError } from "next-auth";
import { getSafeInternalRedirect } from "@/lib/auth/redirects";

const registerSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.email().transform((email) => email.toLowerCase()),
  password: z.string().min(10).max(128),
});

export async function registerCustomer(formData: FormData) {
  const callbackUrl = getSafeInternalRedirect(String(formData.get("callbackUrl") ?? ""));
  const parsed = registerSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    redirect(`/register?error=invalid&callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  const existing = await prisma.user.findUnique({
    where: { email: parsed.data.email },
  });
  if (existing) {
    redirect(`/register?error=exists&callbackUrl=${encodeURIComponent(callbackUrl)}`);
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

  redirect(`/login?registered=1&callbackUrl=${encodeURIComponent(callbackUrl)}`);
}

export async function loginCustomer(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const callbackUrl = getSafeInternalRedirect(String(formData.get("callbackUrl") ?? ""));

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect(`/login?error=invalid&callbackUrl=${encodeURIComponent(callbackUrl)}`);
    }
    throw error;
  }

  redirect(callbackUrl);
}
