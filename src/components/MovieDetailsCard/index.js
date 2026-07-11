import './index.css'

const MovieDetailsCard = ({movieDetails}) => {
  const {
    title,
    backdropPath,
    posterPath,
    voteAverage,
    runtime,
    genres,
    releaseDate,
    overview,
  } = movieDetails

  const backdropUrl = `https://image.tmdb.org/t/p/original${backdropPath}`
  const posterUrl = `https://image.tmdb.org/t/p/w500${posterPath}`

  return (
    <div className="movie-details-card">
      <img src={backdropUrl} alt={title} className="backdrop-image" />

      <div className="movie-content">
        <img src={posterUrl} alt={title} className="poster-image" />

        <div className="movie-info">
          <h1 className="movie-title">{title}</h1>

          <p className="movie-rating">⭐ {voteAverage.toFixed(1)}</p>

          <p className="movie-runtime">⏱ {runtime} min</p>

          <p className="movie-release">📅 {releaseDate}</p>

          <div className="genres-container">
            {genres.map(each => (
              <span key={each.id} className="genre">
                {each.name}
              </span>
            ))}
          </div>

          <h3>Overview</h3>

          <p className="overview">{overview}</p>
        </div>
      </div>
    </div>
  )
}

export default MovieDetailsCard
