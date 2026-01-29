function TopPage({ page, total, perPage, onPageChange }) {
  const totalPages = Math.ceil(total / perPage);
  if (totalPages <= 1) return null;

  const visiblePages = [];
  const start = Math.max(1, page - 1);
  const end = Math.min(totalPages, page + 2);

  for (let i = start; i <= end; i++) visiblePages.push(i);

  return (
    <div className="flex items-center justify-between text-sm text-gray-400 mb-6">
      <p>
        Page <span className="text-cyan-400">{page}</span> of <span className="text-cyan-400">{totalPages}</span>
      </p>

      <div className="flex gap-2">
        {visiblePages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition ${
              p === page ? 'bg-cyan-400 text-black shadow-glow' : 'bg-black/50 border border-purple-600 hover:bg-purple-700'
            }`}
          >
            {p}
          </button>
        ))}

        {end < totalPages && <span className="px-2 text-gray-500">…</span>}
      </div>
    </div>
  );
}

export default TopPage;
