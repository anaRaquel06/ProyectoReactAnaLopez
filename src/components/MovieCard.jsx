import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div>
      <img src={movie.poster} alt={movie.title} width="150" />
      <h3>{movie.title}</h3>
      <p>{movie.description}</p>
      <Link to={`/movie/${movie.id}`}>Ver más</Link>
    </div>
  );
}

export default MovieCard;
