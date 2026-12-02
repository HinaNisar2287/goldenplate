
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const menuItems = await prisma.menuItem.findMany({
      where: {
        available: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: menuItems,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Menu API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load menu items.",
      },
      { status: 500 }
    );
  }
}
