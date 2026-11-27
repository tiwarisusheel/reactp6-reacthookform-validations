import React from "react";

const Header = ({setToggle}) => {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-4">
      
      {/* Logo */}
      <h1 className="text-2xl font-bold text-gray-900">
        MyStore
      </h1>

      {/* Create Button */}
      <button
        onClick={()=>setToggle((prev)=> !prev)}
        type="button"
        className="rounded-lg bg-black px-5 py-2.5 font-medium text-white transition hover:bg-gray-800 cursor-pointer"
      >
        + Create Product
      </button>

    </header>
  );
};

export default Header;