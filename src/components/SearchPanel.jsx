function SearchPanel({ query, setQuery, fetchImages, setPage, inputRef }) {
  const tags = [
    'Student & School',
    'Technology',
    'Architecture',
    'Nature',
    'Food',
    'Travel',
    'Minimal',
    'Fitness',
  ];

  return (
    <div className="space-y-6">

      
      <div className="grid md:grid-cols-3 gap-6">

        
        <div className="md:col-span-2 p-6 rounded-3xl bg-black/30 border border-purple-600 shadow-glow">
          <p className="text-xs uppercase tracking-wide text-pink-400 mb-2">
            Curated Search
          </p>

          <h2 className="text-2xl font-bold mb-3 text-cyan-400">
            Find the mood. Build the board.
          </h2>

          <p className="text-gray-300 text-sm leading-relaxed max-w-xl">
            Explore premium imagery with a neon-inspired creative experience.
            Search by theme, vibe, or subject and curate visuals instantly.
          </p>
        </div>

        
        <div className="p-6 rounded-3xl bg-black/30 border border-purple-600 shadow-glow space-y-4">
          <p className="text-xs uppercase tracking-wide text-purple-400">
            Insight
          </p>

          <div>
            <p className="text-2xl font-bold text-pink-400">11</p>
            <p className="text-gray-300 text-sm">Images per search</p>
          </div>

          <div className="pt-3 border-t border-purple-700">
            <p className="text-sm font-medium text-cyan-400">Unsplash</p>
            <p className="text-xs text-gray-400">Trusted provider</p>
          </div>
        </div>
      </div>

      
      <div className="p-6 rounded-3xl bg-black/30 border border-purple-600 shadow-glow space-y-4">

        
        <div className="flex gap-3">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search photos, ideas, moods..."
            className="flex-1 px-6 py-4 rounded-xl bg-black/50 border border-purple-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-gray-100 placeholder-gray-500 transition"
          />

          <button
            onClick={() => {
              setPage(1);
              fetchImages(query, 1);
            }}
            className="px-6 py-4 rounded-xl bg-cyan-400 hover:bg-pink-400 text-black font-medium transition shadow-glow"
          >
            Search
          </button>
        </div>

        {/* Tags */}
        <div className="flex gap-3 flex-wrap">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setQuery(tag);
                setPage(1);
                fetchImages(tag, 1);
              }}
              className="px-4 py-2 rounded-full bg-black/50 border border-purple-500 hover:bg-cyan-400 hover:text-black text-sm text-gray-100 transition shadow-glow"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchPanel;
