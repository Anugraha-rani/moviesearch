import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';


function Movie() {
   const [movie, setMovie] = useState(null);
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const title = query.get("title");

  useEffect(() => {

    const fetchMovie = async () => {
      const response = await fetch(
        `https://www.omdbapi.com/?t=${title}&apikey=f28eabc0`
      );
      const data = await response.json();
      console.log(data)
      setMovie(data);
    };

    fetchMovie();
    }, [title]);

  return (
    <div style={{textAlign:"center"}} className='bg-dark text-light py-5'>

      {movie && movie.Response === "True" && (
        <>
          <h1>{movie.Title}</h1>

          <img src={movie.Poster} alt={movie.Title} />

          <p><b>Year:</b> {movie.Year}</p>
          <p><b>Country:</b> {movie.Country}</p>
          <p><b>Language:</b> {movie.Language}</p>
          <p><b>Runtime:</b> {movie.Runtime}</p>
          <p><b>Genre:</b> {movie.Genre}</p>
          <p><b>Director:</b> {movie.Director}</p>
          <p><b>Plot:</b> {movie.Plot}</p>
          <p><b>IMDB Rating:</b> {movie.imdbRating}</p>
        </>
      )}
      {movie && movie.Response ==="False" &&(
        <p>Movie Not Found</p>
      )}

    </div>
  );
   
}

export default Movie