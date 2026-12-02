
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { UserRole, OrderStatus } from "@prisma/client";
import { z } from "zod";

const completeOrderSchema = z.object({
  orderId: z.string().min(1),
  status: z.literal("COMPLETED"),
});

export async function PATCH(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const role = session.user.role as UserRole;

    if (role !== UserRole.WAITER && role !== UserRole.ADMIN) {
      return NextResponse.json(
        { error: "You are not allowed to update orders" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validation = completeOrderSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid order update" },
        { status: 400 }
      );
    }

    const order = await prisma.order.findUnique({
      where: { id: validation.data.orderId },
    });

    if (!order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    if (order.status === OrderStatus.CANCELLED) {
      return NextResponse.json(
        { error: "Cancelled orders cannot be completed" },
        { status: 400 }
      );
    }

    const updatedOrder = await prisma.order.update({
      where: { id: validation.data.orderId },
      data: { status: OrderStatus.COMPLETED },
    });

    return NextResponse.json({
      success: true,
      message: "Order marked as completed",
      data: updatedOrder,
    });
  } catch (error) {
    console.error("Waiter order update error:", error);

    return NextResponse.json(
      { error: "Failed to update order" },
      { status: 500 }
    );
  }
}

