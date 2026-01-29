function Header() {
  return (
    <header className="flex items-start justify-between">
      <div>
        <p className=" text-2xl text-cyan-400 pl-18">Unsplash Gallery</p>
        <div className="flex items-center gap-3 pl-1">
          <img
            src="src/asset/cong.jpg"
            alt="profile"
            className="w-15 h-15 rounded-full border border-pink-500"
          />
          <p className="text-sm text-gray-30 ">Cong TV</p>
        </div>
      </div>

      <button className="px-5 py-2 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-black transition">
        Collections
      </button>
    </header>
  );
}

export default Header;
