import { useParams } from "react-router-dom";
import { mockMovies } from "../services/mockData";

function MovieDetailPage() {
  const { id } = useParams();
  const movie = mockMovies.find((m) => m.id === id);

  if (!movie) return <p>Película no encontrada</p>;

  return (
    <div>
      <h2>{movie.title}</h2>
      <img src={movie.poster} alt={movie.title} width="200" />
      <p>{movie.description}</p>
    </div>
  );
}

export default MovieDetailPage;