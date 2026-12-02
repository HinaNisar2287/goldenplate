
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

async function verifyAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return {
      authorized: false as const,
      status: 401,
      error: "Please log in.",
    };
  }

  if (session.user.role !== "ADMIN") {
    return {
      authorized: false as const,
      status: 403,
      error: "Admin access required.",
    };
  }

  return { authorized: true as const };
}

const menuSchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(500).optional().nullable(),
  price: z.coerce.number().positive(),
  image: z.string().trim().url().optional().or(z.literal("")),
  category: z.string().trim().min(2).max(50),
  available: z.boolean().default(true),
});

// GET: Admin can view all menu items
export async function GET() {
  try {
    const access = await verifyAdmin();

    if (!access.authorized) {
      return NextResponse.json(
        { success: false, message: access.error },
        { status: access.status }
      );
    }

    const menuItems = await prisma.menuItem.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      data: menuItems,
    });
  } catch (error) {
    console.error("Admin menu GET error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load menu items." },
      { status: 500 }
    );
  }
}

// POST: Create a menu item
export async function POST(request: Request) {
  try {
    const access = await verifyAdmin();

    if (!access.authorized) {
      return NextResponse.json(
        { success: false, message: access.error },
        { status: access.status }
      );
    }

    const body = await request.json();
    const validation = menuSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: "Invalid menu item details." },
        { status: 400 }
      );
    }

    const item = await prisma.menuItem.create({
      data: {
        ...validation.data,
        price: validation.data.price,
        image: validation.data.image || null,
      },
    });

    return NextResponse.json(
      { success: true, data: item },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin menu POST error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to create menu item." },
      { status: 500 }
    );
  }
}

// PATCH: Edit an existing menu item
export async function PATCH(request: Request) {
  try {
    const access = await verifyAdmin();

    if (!access.authorized) {
      return NextResponse.json(
        { success: false, message: access.error },
        { status: access.status }
      );
    }

    const body = await request.json();

    const updateSchema = menuSchema.extend({
      id: z.string().min(1),
    });

    const validation = updateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: "Invalid menu item details." },
        { status: 400 }
      );
    }

    const { id, ...data } = validation.data;

    const existingItem = await prisma.menuItem.findUnique({
      where: { id },
    });

    if (!existingItem) {
      return NextResponse.json(
        { success: false, message: "Menu item not found." },
        { status: 404 }
      );
    }

    const updatedItem = await prisma.menuItem.update({
      where: { id },
      data: {
        ...data,
        image: data.image || null,
      },
    });

    return NextResponse.json({
      success: true,
      data: updatedItem,
    });
  } catch (error) {
    console.error("Admin menu PATCH error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to update menu item." },
      { status: 500 }
    );
  }
}

// DELETE: Remove a menu item
export async function DELETE(request: Request) {
  try {
    const access = await verifyAdmin();

    if (!access.authorized) {
      return NextResponse.json(
        { success: false, message: access.error },
        { status: access.status }
      );
    }

    const { id } = await request.json();

    if (typeof id !== "string" || !id.trim()) {
      return NextResponse.json(
        { success: false, message: "A valid menu item ID is required." },
        { status: 400 }
      );
    }

    const existingItem = await prisma.menuItem.findUnique({
      where: { id },
    });

    if (!existingItem) {
      return NextResponse.json(
        { success: false, message: "Menu item not found." },
        { status: 404 }
      );
    }

    const orderItemCount = await prisma.orderItem.count({
      where: { menuItemId: id },
    });

    if (orderItemCount > 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This item is linked to existing orders. Mark it unavailable instead of deleting it.",
        },
        { status: 409 }
      );
    }

    await prisma.menuItem.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Menu item deleted successfully.",
    });
  } catch (error) {
    console.error("Admin menu DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to delete menu item." },
      { status: 500 }
    );
  }
}
