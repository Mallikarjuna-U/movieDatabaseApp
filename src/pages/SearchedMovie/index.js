import {useState, useEffect, useCallback} from 'react'
import {useLocation} from 'react-router-dom'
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

const SearchedMovie = () => {
  const [moviesList, setMoviesList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const location = useLocation()
  const query = new URLSearchParams(location.search).get('query')

  const getVideosList = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const API_KEY = '26a86bbe4c02a1be5627ae792f5f28fd'
    const searchedMoviesApiUrl = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
    const response = await fetch(searchedMoviesApiUrl)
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
  }, [query])

  useEffect(() => {
    if (query) {
      getVideosList()
    }
  }, [query, getVideosList])

  const renderVideosList = () => (
    <ul className="search-list-container">
      {moviesList.map(each => (
        <MovieCard key={each.id} movie={each} />
      ))}
    </ul>
  )

  const renderNoResults = () => (
    <div className="no-results-container">
      <h2>No Movies Found</h2>
      <p>Try searching with another movie name.</p>
    </div>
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
        return moviesList.length === 0 ? renderNoResults() : renderVideosList()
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
      <div className="search-container">{renderContent()}</div>
    </>
  )
}

export default SearchedMovie
