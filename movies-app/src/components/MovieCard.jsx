import React from "react";

// MovieCard component
const MovieCard = ({ movie: title, vote_average, poster_path, release_date, original_language }) => {
  return (
    <div className="movie-card rounded-3xl bg-amber-300">
      <div className="w-[200px]">
        {" "}
        <img src={poster_path 
            ? `http://image.tmdb.org/t/p/w500/${poster_path}` : `no-movie.png`} 
            alt={card.title} className="movie-poster" />
      </div>
      {/* <h2 className="movie-title">{card.title}</h2>
      <p className="movie-description">{card.description}</p>
      <p className="movie-release-date">Release Date: {card.releaseDate}</p> */}
    </div>
  );
};

export default MovieCard;
