import {useState, useEffect} from 'react'
import Loader from 'react-loader-spinner'
import Header from '../../components/Header'
import MovieCard from '../../components/MovieCard'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const TopRated = () => {
  const [moviesList, setMoviesList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getVideosList = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const API_KEY = '26a86bbe4c02a1be5627ae792f5f28fd'
    const topRatedMoviesApiUrl = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`
    const response = await fetch(topRatedMoviesApiUrl)
    if (response.ok) {
      setApiStatus(apiStatusConstants.success)
      const fetchedData = await response.json()
      const updatedData = fetchedData.results.map(each => ({
        id: each.id,
        title: each.title,
        posterPath: each.poster_path,
        voteAverage: each.vote_average,
      }))
      setMoviesList(updatedData)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }
  useEffect(() => {
    getVideosList()
  }, [])

  const renderVideosList = () => (
    <ul className="top-rated-list-container">
      {moviesList.map(each => (
        <MovieCard key={each.id} movie={each} />
      ))}
    </ul>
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
      <button type="button" className="retry-btn" onClick={getVideosList}>
        Retry
      </button>
    </div>
  )

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderVideosList()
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
      <div className="top-rated-container">{renderContent()}</div>
    </>
  )
}

export default TopRated
