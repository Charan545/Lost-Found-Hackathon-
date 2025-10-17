import { prisma } from "@/app/lib/prisma";
import Link from "next/link";

export default async function ItemsPage() {
  const items = await prisma.item.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold">All items</h2>
      <div className="grid gap-3">
        {items.map((it) => (
          <Link key={it.id} href={`/items/${it.id}`} className="border rounded p-3">
            <div className="font-medium">{it.title}</div>
            <div className="text-sm text-gray-600">{it.description}</div>
            {it.location && <div className="text-xs mt-1">Location: {it.location}</div>}
            {it.isClaimed && <div className="text-xs text-green-600 mt-1">Claimed</div>}
          </Link>
        ))}
      </div>
    </div>
  );
}


