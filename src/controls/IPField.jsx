import arrowIcon from "../../public/images/icon-arrow.svg";

import { useState } from "react";

export default function IPField({ onSearch, error }) {
  const [isLoading, setIsLoading] = useState(false);
  const [query, setQuery] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!query) {
      return;
    }
    setIsLoading(true);

    // call parent with entered domain
    onSearch(query);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="flex w-[90%] md:w-[60%] lg:w-[45%] justify-between mx-auto mt-8 bg-white rounded-2xl font-normal"
      >
        <input
          type="text"
          placeholder="Search for any domain"
          className="py-4 px-3.5 text-left w-[87%] focus:outline-0 cursor-pointer"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          aria-disabled={isLoading}
          className="bg-black flex justify-center items-center rounded-r-2xl py-4 px-3.5 w-[13%] cursor-pointer"
        >
          <img
            src={arrowIcon}
            alt="arrow icon"
            className="block w-5 h-5 lg:w-3 lg:h-3"
          />
        </button>
      </form>
      {error && <p className="text-center mt-3 lg:mt-2 lg:my-0 text-red-400 w-[90%] md:w-[60%] lg:w-[45%] mx-auto">{error}</p>}
    </>
  );
}
