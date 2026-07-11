import './index.css'

const MovieCastCard = ({cast}) => {
  const {originalName, profilePath, character} = cast
  const profileUrl = `https://image.tmdb.org/t/p/w500${profilePath}`
  return (
    <li className="cast-item">
      <img src={profileUrl} alt={originalName} className="cast-profile" />
      <h1 className="profile-name">{originalName}</h1>
      <p className="character-name">{character}</p>
    </li>
  )
}

export default MovieCastCard
