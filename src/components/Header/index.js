import {Link, useHistory} from 'react-router-dom'
import {useState} from 'react'
import './index.css'

const Header = () => {
  const [searchInput, setSearchInput] = useState('')
  const history = useHistory()

  const onClickSearch = () => {
    history.push(`/search?query=${searchInput}`)
  }

  return (
    <nav className="header">
      <Link to="/">
        <h1 className="header-title">movieDB</h1>
      </Link>
      <input
        type="text"
        value={searchInput}
        className="search-input"
        placeholder="Search"
        onChange={event => setSearchInput(event.target.value)}
      />
      <button
        type="button"
        className="search-icon-btn"
        onClick={onClickSearch}
        data-testid="searchButton"
      >
        Search
      </button>
      <ul className="header-menu">
        <Link to="/">
          <li className="header-menu-item">Popular</li>
        </Link>
        <Link to="/top-rated">
          <li className="header-menu-item">Top Rated</li>
        </Link>
        <Link to="/upcoming">
          <li className="header-menu-item">Upcoming</li>
        </Link>
      </ul>
    </nav>
  )
}

export default Header
