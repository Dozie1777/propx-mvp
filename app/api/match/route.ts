import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const budget = body?.budget ?? "not specified";
  const strategy = body?.strategy ?? "buy-to-let";

  return NextResponse.json({
    recommendation: "Birmingham Refurb Opportunity",
    reason: `Best demo match for budget ${budget} and strategy ${strategy}: strong value-add potential, contractor availability, and attractive projected yield.`
  });
}
