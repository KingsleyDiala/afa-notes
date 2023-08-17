import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import options from "../auth/[...nextauth]/options";

export async function GET(request: Request) {
  const session = getServerSession(options);

  return NextResponse.json({
    authenticated: !!session,
    session,
  });
}
