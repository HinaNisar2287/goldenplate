
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { UserRole } from "@prisma/client";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json(
        { success: false, message: "Please log in." },
        { status: 401 }
      );
    }

    if (session.user.role !== UserRole.ADMIN) {
      return NextResponse.json(
        { success: false, message: "Admin access required." },
        { status: 403 }
      );
    }

    const customers = await prisma.user.findMany({
      where: {
        role: UserRole.CUSTOMER,
      },
      select: {
        id: true,
        name: true,
        email: true,
        whatsappNumber: true,
        createdAt: true,
        _count: {
          select: {
            orders: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const formattedCustomers = customers.map((customer) => ({
      id: customer.id,
      name: customer.name,
      email: customer.email,
      whatsappNumber: customer.whatsappNumber,
      createdAt: customer.createdAt.toISOString(),
      totalOrders: customer._count.orders,
    }));

    return NextResponse.json({
      success: true,
      data: formattedCustomers,
    });
  } catch (error) {
    console.error("Admin customers API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load customers." },
      { status: 500 }
    );
  }
}
