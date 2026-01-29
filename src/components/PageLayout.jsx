function PageLayout({ page, total, perPage, onPrev, onNext }) {
  const totalPages = Math.ceil(total / perPage);
  if (total === 0) return null;

  return (
    <div className="flex justify-center items-center gap-6 mt-4">
      <button
        disabled={page === 1}
        onClick={onPrev}
        className="px-4 py-2 rounded-lg bg-black/50 border border-purple-600 hover:bg-purple-700 disabled:opacity-40 transition shadow-glow"
      >
        Previous
      </button>

      <p className="text-gray-400">Page {page} of {totalPages}</p>

      <button
        disabled={page === totalPages}
        onClick={onNext}
        className="px-4 py-2 rounded-lg bg-black/50 border border-purple-600 hover:bg-purple-700 disabled:opacity-40 transition shadow-glow"
      >
        Next
      </button>
    </div>
  );
}

export default PageLayout;
