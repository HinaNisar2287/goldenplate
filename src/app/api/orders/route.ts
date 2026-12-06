
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { UserRole, OrderStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    // 1. Verify the logged-in user
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "Please log in to place an order." },
        { status: 401 }
      );
    }

    if (session.user.role !== UserRole.CUSTOMER) {
      return NextResponse.json(
        { success: false, message: "Only customers can place orders." },
        { status: 403 }
      );
    }

    // 2. Read and validate request data
    const body = await request.json();

    const { items, phone, address, notes } = body;

    if (
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 50
    ) {
      return NextResponse.json(
        { success: false, message: "Your cart is empty or invalid." },
        { status: 400 }
      );
    }

    if (
      typeof phone !== "string" ||
      !phone.trim() ||
      phone.length > 30
    ) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid phone number." },
        { status: 400 }
      );
    }

    if (
      typeof address !== "string" ||
      !address.trim() ||
      address.length > 500
    ) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid address." },
        { status: 400 }
      );
    }

    if (
      notes !== undefined &&
      notes !== null &&
      (typeof notes !== "string" || notes.length > 1000)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid order notes." },
        { status: 400 }
      );
    }

    const normalizedItems = new Map<string, number>();

    for (const item of items) {
      if (
        !item ||
        typeof item.id !== "string" ||
        !item.id.trim() ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 100
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid cart item." },
          { status: 400 }
        );
      }

      const previousQuantity = normalizedItems.get(item.id) ?? 0;
      const newQuantity = previousQuantity + item.quantity;

      if (newQuantity > 100) {
        return NextResponse.json(
          { success: false, message: "Maximum quantity exceeded." },
          { status: 400 }
        );
      }

      normalizedItems.set(item.id, newQuantity);
    }

    // 3. Fetch actual menu items and prices from NeonDB
    const menuItems = await prisma.menuItem.findMany({
      where: {
        id: { in: Array.from(normalizedItems.keys()) },
        available: true,
      },
    });

    if (menuItems.length !== normalizedItems.size) {
      return NextResponse.json(
        {
          success: false,
          message: "Some menu items are unavailable. Please refresh your cart.",
        },
        { status: 400 }
      );
    }

    // 4. Calculate total using database prices
    const orderItems = menuItems.map((menuItem) => ({
      menuItemId: menuItem.id,
      quantity: normalizedItems.get(menuItem.id)!,
      unitPrice: menuItem.price,
    }));

    const total = orderItems.reduce(
      (sum, item) =>
        sum + Number(item.unitPrice) * item.quantity,
      0
    );

    if (!Number.isFinite(total) || total <= 0) {
      return NextResponse.json(
        { success: false, message: "Invalid order total." },
        { status: 400 }
      );
    }

    // 5. Save order and order items in one transaction
    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        status: OrderStatus.PENDING,
        total,
        contactPhone: phone.trim(),
        deliveryAddress: address.trim(),
        deliveryDate: new Date(),
preferredTime: new Date().toLocaleTimeString("en-PK", {
  timeZone: "Asia/Karachi",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
}),
        orderNotes: notes?.trim() || null,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    // 6. Return the created order
    return NextResponse.json(
      {
        success: true,
        message: "Order placed successfully.",
        order: {
          id: order.id,
          status: order.status,
          total: Number(order.total),
          createdAt: order.createdAt,
          deliveryDate: order.deliveryDate,
          preferredTime: order.preferredTime,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create order API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to place your order. Please try again.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Verify customer session
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "Please log in to view your orders." },
        { status: 401 }
      );
    }

    if (session.user.role !== UserRole.CUSTOMER) {
      return NextResponse.json(
        { success: false, message: "Access denied." },
        { status: 403 }
      );
    }

    // Fetch only this customer's orders
    const orders = await prisma.order.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        items: {
          include: {
            menuItem: {
              select: {
                id: true,
                name: true,
                image: true,
                category: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: orders.map((order) => ({
          id: order.id,
          status: order.status,
          total: Number(order.total),
          contactPhone: order.contactPhone,
          deliveryAddress: order.deliveryAddress,
          deliveryDate: order.deliveryDate,
          preferredTime: order.preferredTime,
          orderNotes: order.orderNotes,
          createdAt: order.createdAt,
          items: order.items.map((item) => ({
            id: item.id,
            name: item.menuItem.name,
            image: item.menuItem.image,
            category: item.menuItem.category,
            quantity: item.quantity,
            unitPrice: Number(item.unitPrice),
            subtotal: Number(item.unitPrice) * item.quantity,
          })),
        })),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Customer orders API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load your orders.",
      },
      { status: 500 }
    );
  }
}
