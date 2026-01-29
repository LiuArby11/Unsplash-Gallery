function Overlay({ isOpen, image, onClose }) {
  if (!isOpen || !image) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="relative bg-gradient-to-b from-[#1a0030] to-[#2b0050] rounded-2xl overflow-hidden max-w-3xl w-full shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-white text-xl font-bold px-3 py-1 bg-pink-600 rounded-full hover:bg-pink-500 transition"
        >
          X
        </button>

        <img
          src={image.urls.regular}
          alt={image.alt_description || 'Unsplash image'}
          className="w-full h-auto object-cover"
        />

        <div className="p-4 text-white bg-black/40">
          <p className="font-semibold text-cyan-400">{image.user.name}</p>
          <p className="text-sm text-gray-300">{image.alt_description}</p>
        </div>
      </div>
    </div>
  );
}

export default Overlay;
