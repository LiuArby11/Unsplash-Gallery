function Collections() {
  const collections = [
    { title: 'Neon Study', desc: 'Colorful desks & soft neon lights', tag: 'STUDY NEON' },
    { title: 'Cyber Work', desc: 'Tech setups with glowing screens', tag: 'CYBER OFFICE' },
    { title: 'City Vibe', desc: 'Urban architecture at night', tag: 'URBAN NIGHT' },
    { title: 'Nature Glow', desc: 'Forests and rivers with soft lights', tag: 'NATURE NEON' },
  ];

  return (
    <div className="mt-14 p-8 rounded-3xl bg-black/40 border border-purple-700 shadow-glow">
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-xs uppercase tracking-wide text-purple-400">Collections</p>
          <h3 className="text-lg font-semibold text-white">Curated neon paths</h3>
        </div>
        <p className="text-xs text-gray-400">Click a card to search instantly</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        {collections.map((item) => (
          <div
            key={item.title}
            className="p-5 rounded-2xl bg-black/20 hover:bg-purple-800/30 border border-purple-600 cursor-pointer shadow-glow"
          >
            <h4 className="font-semibold text-cyan-400 mb-2">{item.title}</h4>
            <p className="text-sm text-gray-300 mb-4 leading-relaxed">{item.desc}</p>
            <p className="text-xs uppercase tracking-wide text-pink-400">{item.tag}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Collections;
