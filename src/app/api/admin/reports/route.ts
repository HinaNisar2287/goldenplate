
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { UserRole, OrderStatus } from "@prisma/client";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Verify administrator access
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

    // Count orders by status
    const statusCounts = await prisma.order.groupBy({
      by: ["status"],
      _count: { _all: true },
    });

    const counts = {
      PENDING: 0,
      PROCESSING: 0,
      COMPLETED: 0,
      CANCELLED: 0,
    };

    for (const item of statusCounts) {
      counts[item.status] = item._count._all;
    }

    // Calculate revenue from completed orders only
    const revenueResult = await prisma.order.aggregate({
      where: { status: OrderStatus.COMPLETED },
      _sum: { total: true },
    });

    const totalRevenue = Number(
      revenueResult._sum.total?.toString() ?? "0"
    );

    // Get completed orders from the last seven days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const weeklyOrders = await prisma.order.findMany({
      where: {
        status: OrderStatus.COMPLETED,
        createdAt: { gte: sevenDaysAgo },
      },
      select: {
        total: true,
        createdAt: true,
      },
      orderBy: { createdAt: "asc" },
    });

    // Prepare daily sales data
    const dailySales = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(sevenDaysAgo);
      date.setDate(date.getDate() + index);

      return {
        date: date.toISOString().slice(0, 10),
        revenue: 0,
        orders: 0,
      };
    });

    for (const order of weeklyOrders) {
      const date = order.createdAt.toISOString().slice(0, 10);
      const day = dailySales.find((item) => item.date === date);

      if (day) {
        day.revenue += Number(order.total.toString());
        day.orders += 1;
      }
    }

    // Get the latest ten orders
    const recentOrders = await prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        status: true,
        total: true,
        createdAt: true,
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        totalOrders: Object.values(counts).reduce(
          (sum, value) => sum + value,
          0
        ),
        completedOrders: counts.COMPLETED,
        pendingOrders: counts.PENDING,
        processingOrders: counts.PROCESSING,
        cancelledOrders: counts.CANCELLED,
        totalRevenue,
        dailySales,
        recentOrders: recentOrders.map((order) => ({
          id: order.id,
          status: order.status,
          total: Number(order.total.toString()),
          createdAt: order.createdAt.toISOString(),
          customerName: order.user.name,
          customerEmail: order.user.email,
        })),
      },
    });
  } catch (error) {
    console.error("Admin reports API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load sales reports." },
      { status: 500 }
    );
  }
}
