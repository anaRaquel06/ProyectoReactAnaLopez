import { createContext, useState } from "react";

export const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);

  return (
    <MovieContext.Provider value={{ searchTerm, setSearchTerm, movies, setMovies }}>
      {children}
    </MovieContext.Provider>
  );
}