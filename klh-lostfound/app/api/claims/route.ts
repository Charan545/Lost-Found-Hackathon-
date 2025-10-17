import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { auth } from "@/auth";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) return new NextResponse("Unauthorized", { status: 401 });

  const { itemId, message } = await req.json();
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return new NextResponse("User not found", { status: 400 });

  const claim = await prisma.claim.create({
    data: {
      itemId,
      claimerId: user.id,
      message: message ?? null,
    },
  });

  return NextResponse.json(claim, { status: 201 });
}


