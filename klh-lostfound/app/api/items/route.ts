import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  const items = await prisma.item.findMany({
    orderBy: { createdAt: "desc" },
    include: { owner: true },
  });
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) return new NextResponse("Unauthorized", { status: 401 });

  const body = await req.json();
  const { title, description, imageUrl, location } = body ?? {};

  const owner = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!owner) return new NextResponse("User not found", { status: 400 });

  const item = await prisma.item.create({
    data: {
      title,
      description,
      imageUrl: imageUrl ?? null,
      location: location ?? null,
      ownerId: owner.id,
    },
  });

  return NextResponse.json(item, { status: 201 });
}


