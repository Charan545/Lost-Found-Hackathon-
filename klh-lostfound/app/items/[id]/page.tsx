import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

export default async function ItemDetailPage({ params }: Props) {
  const { id } = await params;
  const item = await prisma.item.findUnique({ where: { id } });
  if (!item) return notFound();
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-2xl font-semibold">{item.title}</h2>
      <p>{item.description}</p>
      {item.location && <div className="text-sm text-gray-600">Location: {item.location}</div>}
      <form action={claimItem} className="mt-4 flex gap-2">
        <input type="hidden" name="itemId" value={item.id} />
        <input name="message" placeholder="How can you prove ownership?" className="border p-2 rounded flex-1" />
        <button className="px-4 py-2 border rounded" disabled={item.isClaimed}>
          {item.isClaimed ? "Already claimed" : "Claim item"}
        </button>
      </form>
    </div>
  );
}

async function claimItem(formData: FormData) {
  "use server";
  const itemId = formData.get("itemId") as string;
  const message = (formData.get("message") as string) || "";
  await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/claims`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ itemId, message }),
  });
}


