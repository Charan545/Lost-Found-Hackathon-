export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-semibold">Lost and Found</h1>
      <p className="text-gray-600">Post lost items and help others recover them.</p>
      <div className="flex gap-3">
        <a className="px-4 py-2 text-sm border rounded" href="/create">Post a lost item</a>
        <a className="px-4 py-2 text-sm border rounded" href="/items">Browse items</a>
      </div>
    </div>
  );
}
