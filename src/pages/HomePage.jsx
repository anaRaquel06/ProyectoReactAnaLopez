import { useContext, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { MovieContext } from "../context/MovieContext";
import { mockMovies } from "../services/mockData";

function HomePage() {
  const { searchTerm, movies, setMovies } = useContext(MovieContext);

  useEffect(() => {
    const filtered = mockMovies.filter((movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setMovies(filtered);
  }, [searchTerm]);

  return (
    <>
      <h1>Explorador de Películas</h1>
      <SearchBar />
      <div>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </>
  );
}

export default HomePage;