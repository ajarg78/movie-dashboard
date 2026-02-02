import React from 'react'
import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = props => {
  const {movieDetails} = props
  const {id, title, posterPath, voteAverage} = movieDetails

  return (
    <div className="movie-card-container col-12 col-sm-6 col-lg-3 mb-4">
      <div className="movie h-100">
        <img
          className="poster-size"
          alt={title}
          src={posterPath}
          data-testid="movieImage"
        />
        <div className="d-flex flex-column align-items-center mt-2 p-2">
          <h1 className="movie-title m-0 text-center" data-testid="movieTitle">
            {title}
          </h1>
          <p className="movie-rating mb-0 mt-1" data-testid="movieRating">
            Rating: {voteAverage.toFixed(1)}
          </p>
        </div>
        <Link
          to={`/movie/${id}`}
          className="mt-auto align-self-center w-100 p-2"
        >
          <button
            className="view-details w-100"
            type="button"
            data-testid="viewDetailsButton"
          >
            View Details
          </button>
        </Link>
      </div>
    </div>
  )
}

export default MovieCard
