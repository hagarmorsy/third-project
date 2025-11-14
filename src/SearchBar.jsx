import React from "react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search tasks..."
      className="
        w-full 
        px-3 py-2 
        mb-4 
        rounded-lg 
        bg-white/90 text-gray-800 
        focus:outline-none focus:ring-2 focus:ring-cyan-400 
        shadow-inner
        text-sm sm:text-base
      "
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default SearchBar;