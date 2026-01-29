function ImageGrid({ images, query, hasSearched, onImageClick }) {
  if (hasSearched && images.length === 0) {
    return <p className="text-center text-gray-400">No results for “{query}”</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {images.map(img => (
        <div
          key={img.id}
          onClick={() => onImageClick(img)}
          className="relative group overflow-hidden rounded-2xl cursor-pointer border border-[#5c00ff] bg-black/20 shadow-glow"
        >
          <img
            src={img.urls.small}
            alt={img.alt_description || ''}
            className="w-full h-40 object-cover group-hover:scale-105 transition duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 flex items-end p-2">
            <p className="text-xs text-pink-400">{img.user.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ImageGrid;
