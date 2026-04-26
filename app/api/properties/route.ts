import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { propertySchema } from "@/lib/validators";

export async function GET() {
  try {
    const properties = await prisma.property.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json(properties);
  } catch {
    return NextResponse.json({ error: "Failed to fetch properties." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = propertySchema.parse(body);
    const property = await prisma.property.create({ data });
    return NextResponse.json(property, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create property." }, { status: 400 });
  }
}
