import {useState, useEffect, useCallback} from 'react'
import {useParams} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import Header from '../../components/Header'
import MovieDetailsCard from '../../components/MovieDetailsCard'
import MovieCastCard from '../../components/MovieCastCard'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const toCamelCase = str =>
  str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase())

const convertKeysToCamelCase = data => {
  if (Array.isArray(data)) {
    return data.map(convertKeysToCamelCase)
  }
  if (data !== null && typeof data === 'object') {
    return Object.keys(data).reduce((acc, key) => {
      acc[toCamelCase(key)] = convertKeysToCamelCase(data[key])
      return acc
    }, {})
  }
  return data
}

const MovieDetails = () => {
  const [movieDetails, setMovieDetails] = useState({})
  const [castList, setCastList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const {id} = useParams()

  const getMovieData = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const API_KEY = '26a86bbe4c02a1be5627ae792f5f28fd'
    const movieDetailsApiUrl = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
    const movieCastDetailsApiUrl = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`
    try {
      const [detailsResponse, castResponse] = await Promise.all([
        fetch(movieDetailsApiUrl),
        fetch(movieCastDetailsApiUrl),
      ])
      if (detailsResponse.ok && castResponse.ok) {
        const detailsData = await detailsResponse.json()
        const castData = await castResponse.json()
        const updatedMovieDetails = convertKeysToCamelCase(detailsData)
        const updatedCastList = convertKeysToCamelCase(castData.cast)
        setMovieDetails(updatedMovieDetails)
        setCastList(updatedCastList)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [id])

  useEffect(() => {
    getMovieData()
  }, [getMovieData])

  const renderSuccess = () => (
    <>
      <MovieDetailsCard movieDetails={movieDetails} />
      <h1 className="movie-cast-heading">Cast</h1>
      <ul className="movie-cast-list-container">
        {castList.map(each => (
          <MovieCastCard key={each.id} cast={each} />
        ))}
      </ul>
    </>
  )

  const renderLoader = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  const renderFailure = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="faillure-heading">Oops! Something Went Wrong </h1>
      <p className="faillure-content">
        We are having some trouble completing your request. Please try again.
      </p>
      <button type="button" className="retry-btn" onClick={getMovieData}>
        Retry
      </button>
    </div>
  )

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderSuccess()
      case apiStatusConstants.failure:
        return renderFailure()
      case apiStatusConstants.inProgress:
        return renderLoader()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <div className="movie-details-container">{renderContent()}</div>
    </>
  )
}

export default MovieDetails
