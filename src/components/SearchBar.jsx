import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";

function SearchBar() {
  const { searchTerm, setSearchTerm } = useContext(MovieContext);

  return (
    <input
      type="text"
      placeholder="Buscar películas..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}

export default SearchBar;