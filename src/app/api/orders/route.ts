
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

const orderSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1)
    .max(50)
    .refine(
      (items) => new Set(items.map((item) => item.id)).size === items.length,
      "Duplicate menu items are not allowed."
    ),

  contactPhone: z.string().trim().min(7).max(20),
  deliveryAddress: z.string().trim().min(8).max(500),
  deliveryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  preferredTime: z.string().regex(/^\d{2}:\d{2}$/),
  orderNotes: z.string().max(500).optional(),
});

export async function POST(request: Request) {
  try {
    // Verify the customer's authenticated session.
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json(
        { error: "Please log in before placing an order." },
        { status: 401 }
      );
    }

    if (session.user.role !== "CUSTOMER") {
      return NextResponse.json(
        { error: "Only customers can place orders." },
        { status: 403 }
      );
    }

    // Validate the submitted checkout information.
    const body = await request.json();
    const validation = orderSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Invalid order information.",
          details: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Convert the delivery date into a database DateTime.
    const deliveryDate = new Date(
      `${data.deliveryDate}T00:00:00.000Z`
    );

    if (
      Number.isNaN(deliveryDate.getTime()) ||
      deliveryDate.toISOString().slice(0, 10) !== data.deliveryDate
    ) {
      return NextResponse.json(
        { error: "Invalid delivery date." },
        { status: 400 }
      );
    }

    // Fetch actual prices and availability from Neon.
    const menuItems = await prisma.menuItem.findMany({
      where: {
        id: {
          in: data.items.map((item) => item.id),
        },
        available: true,
      },
    });

    if (menuItems.length !== data.items.length) {
      return NextResponse.json(
        { error: "One or more menu items are unavailable." },
        { status: 400 }
      );
    }

    const quantityMap = new Map(
      data.items.map((item) => [item.id, item.quantity])
    );

    let total = new Prisma.Decimal(0);

    const orderItems = menuItems.map((menuItem) => {
      const quantity = quantityMap.get(menuItem.id)!;
      const unitPrice = menuItem.price;

      total = total.add(unitPrice.mul(quantity));

      return {
        menuItemId: menuItem.id,
        quantity,
        unitPrice,
      };
    });

    // Save the order and its items together.
    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        contactPhone: data.contactPhone,
        deliveryAddress: data.deliveryAddress,
        deliveryDate,
        preferredTime: data.preferredTime,
        orderNotes: data.orderNotes?.trim() || null,
        total,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your order has been placed successfully.",
        order: {
          id: order.id,
          status: order.status,
          total: order.total.toString(),
          createdAt: order.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Order creation error:", error);

    return NextResponse.json(
      { error: "Unable to place your order. Please try again." },
      { status: 500 }
    );
  }
}
