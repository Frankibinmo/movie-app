import React from "react";

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div>
      <div className="w-1/3 bg-dark-100 rounded-xl text-white">
        {/* <img src="../src/assets/search-bg.png" alt="search" /> */}
        <input
          type="text"
          placeholder="serach through thousands of movies"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border w-full py-3 px-6 " 
          
        />
      </div>
    </div>
  );
};

export default Search;
