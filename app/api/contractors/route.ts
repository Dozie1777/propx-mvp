import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contractorSchema } from "@/lib/validators";

export async function GET() {
  try {
    const contractors = await prisma.contractor.findMany({ orderBy: { rating: "desc" } });
    return NextResponse.json(contractors);
  } catch {
    return NextResponse.json({ error: "Failed to fetch contractors." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = contractorSchema.parse(body);
    const contractor = await prisma.contractor.create({ data });
    return NextResponse.json(contractor, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create contractor." }, { status: 400 });
  }
}
