import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = ({movie}) => {
  const {id, posterPath, title, voteAverage} = movie

  const rating = Math.floor(voteAverage * 10) / 10
  const posterUrl = `https://image.tmdb.org/t/p/w500${posterPath}`
  return (
    <li className="movie-card">
      <img src={posterUrl} alt={title} className="movie-img" />
      <h1 className="movie-title">{title}</h1>
      <p className="movie-rating">{rating}</p>
      <Link to={`/movie/${id}`} className="video-link">
        <button type="button">View Details</button>
      </Link>
    </li>
  )
}

export default MovieCard
