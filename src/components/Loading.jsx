function Loading({ perPage }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
      {Array.from({ length: perPage }).map((_, i) => (
        <div key={i} className="h-40 rounded-2xl bg-black/50 border border-purple-600 animate-pulse shadow-glow" />
      ))}
    </div>
  );
}

export default Loading;
