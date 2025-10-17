async function createItem(formData: FormData) {
  "use server";
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const location = (formData.get("location") as string) || "";
  await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, location }),
  });
}

export default function CreatePage() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold">Post a lost item</h2>
      <form action={createItem} className="flex flex-col gap-3 max-w-xl">
        <input name="title" placeholder="Title" className="border p-2 rounded" required />
        <textarea name="description" placeholder="Description" className="border p-2 rounded" required />
        <input name="location" placeholder="Location (optional)" className="border p-2 rounded" />
        <button className="px-4 py-2 border rounded self-start">Create</button>
      </form>
    </div>
  );
}


