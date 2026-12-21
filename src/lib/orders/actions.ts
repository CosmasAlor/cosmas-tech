"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  AccountStatus,
  OrderStatus,
  UserRole,
} from "@/generated/prisma/enums";
import { auth } from "@/lib/auth/config";
import { prisma } from "@/lib/database/prisma";

const reviewDraftOrderSchema = z.object({
  orderId: z.string().trim().min(1).max(50),
  decision: z.enum(["approve", "cancel"]),
});

export async function reviewDraftOrder(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const administrator = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, status: true },
  });
  if (
    !administrator ||
    administrator.status !== AccountStatus.ACTIVE ||
    (administrator.role !== UserRole.ADMINISTRATOR &&
      administrator.role !== UserRole.SUPER_ADMINISTRATOR)
  ) {
    redirect("/dashboard");
  }

  const parsed = reviewDraftOrderSchema.safeParse({
    orderId: formData.get("orderId"),
    decision: formData.get("decision"),
  });
  if (!parsed.success) {
    throw new Error("Choose a valid draft-order review action.");
  }

  const nextStatus =
    parsed.data.decision === "approve" ? OrderStatus.PENDING : OrderStatus.CANCELLED;

  await prisma.$transaction(async (transaction) => {
    const order = await transaction.order.findFirst({
      where: { id: parsed.data.orderId, status: OrderStatus.DRAFT },
      select: { id: true, orderNumber: true, status: true },
    });
    if (!order) {
      throw new Error("This draft order has already been reviewed or no longer exists.");
    }

    const updated = await transaction.order.updateMany({
      where: { id: order.id, status: OrderStatus.DRAFT },
      data: { status: nextStatus },
    });
    if (updated.count !== 1) {
      throw new Error("The draft order changed during review. Refresh and try again.");
    }

    await transaction.auditLog.create({
      data: {
        actorUserId: session.user.id,
        action:
          parsed.data.decision === "approve"
            ? "DRAFT_ORDER_APPROVED"
            : "DRAFT_ORDER_CANCELLED",
        entityType: "Order",
        entityId: order.id,
        metadata: {
          orderNumber: order.orderNumber,
          from: order.status,
          to: nextStatus,
        },
      },
    });
  });

  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath("/dashboard");
  redirect(
    `/admin/orders?updated=${parsed.data.decision === "approve" ? "approved" : "cancelled"}`,
  );
}
