
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { UserRole } from "@prisma/client";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const settingsSchema = z.object({
  restaurant: z.object({
    restaurantName: z.string().min(1).max(100),
    description: z.string().max(500),
    phone: z.string().max(30),
    email: z.email().or(z.literal("")),
    address: z.string().max(300),
    openingHours: z.string().max(200),
  }),
  administration: z.object({
    allowCustomerRegister: z.boolean(),
    requireLoginToOrder: z.boolean(),
    maintenanceMode: z.boolean(),
    contactEmail: z.email().or(z.literal("")),
  }),
});

type SettingsUpsertArgs = {
  where: { id: string };
  update: Record<string, unknown>;
  create: Record<string, unknown>;
};

type SettingsDelegate = {
  upsert(args: SettingsUpsertArgs): Promise<Record<string, unknown>>;
};

const settingsPrisma = prisma as unknown as {
  restaurantSettings: SettingsDelegate;
  administrationSettings: SettingsDelegate;
};

async function verifyAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return null;

  if (session.user.role !== UserRole.ADMIN) return null;

  return session.user;
}

export async function GET() {
  const admin = await verifyAdmin();

  if (!admin) {
    return NextResponse.json(
      { error: "Unauthorized access" },
      { status: 403 }
    );
  }

  try {
    const [restaurant, administration] = await Promise.all([
      settingsPrisma.restaurantSettings.upsert({
        where: { id: "main" },
        update: {},
        create: { id: "main" },
      }),
      settingsPrisma.administrationSettings.upsert({
        where: { id: "main" },
        update: {},
        create: { id: "main" },
      }),
    ]);

    return NextResponse.json({
      restaurant,
      administration,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to load settings" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const admin = await verifyAdmin();

  if (!admin) {
    return NextResponse.json(
      { error: "Unauthorized access" },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const parsed = settingsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid settings data" },
        { status: 400 }
      );
    }

    const [restaurant, administration] = await Promise.all([
      settingsPrisma.restaurantSettings.upsert({
        where: { id: "main" },
        update: parsed.data.restaurant,
        create: { id: "main", ...parsed.data.restaurant },
      }),
      settingsPrisma.administrationSettings.upsert({
        where: { id: "main" },
        update: parsed.data.administration,
        create: { id: "main", ...parsed.data.administration },
      }),
    ]);

    return NextResponse.json({
      message: "Settings saved successfully",
      restaurant,
      administration,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to save settings" },
      { status: 500 }
    );
  }
}

