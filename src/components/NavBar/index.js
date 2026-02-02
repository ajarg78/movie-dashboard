import React from 'react'
import { Link, withRouter } from 'react-router-dom'
import SearchMoviesContext from '../../context/SearchMoviesContext'
import './index.css'

const NavBar = (props) => {
  const renderSearchBar = () => (
    <SearchMoviesContext.Consumer>
      {value => {
        const {
          onTriggerSearchingQuery,
          onChangeSearchInput,
          searchInput,
          apiStatus,
        } = value

        const onChangeHandler = event => onChangeSearchInput(event.target.value)

        const onSearchHandler = event => {
          event.preventDefault()
          const { history } = props
          onTriggerSearchingQuery()
          history.push('/search')
        }

        const onKeyPressHandler = event => {
          if (event.key === 'Enter') {
            onSearchHandler(event)
          }
        }

        return (
          <div className="d-flex align-items-center">
            <input
              type="text"
              className="me-2 search-input"
              onChange={onChangeHandler}
              onKeyPress={onKeyPressHandler}
              value={searchInput}
              placeholder="Search Movies"
              data-testid="searchInput"
            />
            <button
              className="btn btn-outline-info"
              type="button"
              onClick={onSearchHandler}
              data-testid="searchButton"
            >
              Search
            </button>
          </div>
        )
      }}
    </SearchMoviesContext.Consumer>
  )

  return (
    <nav
      className="navbar-container d-flex align-items-center p-3"
      data-testid="navbar"
    >
      <Link to="/" className="logo-container text-decoration-none">
        <h1 className="page-logo" data-testid="movieDBLogo">
          movieDB
        </h1>
      </Link>
      <div className="ms-auto d-flex align-items-center">
        <ul className="order-1 d-flex align-items-center p-0 mb-0 ms-3 nav-items-list">
          <li className="nav-item">
            <Link to="/" className="nav-link" data-testid="popularLink">
              Popular
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/top-rated" className="nav-link" data-testid="topRatedLink">
              Top Rated
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/upcoming" className="nav-link" data-testid="upcomingLink">
              Upcoming
            </Link>
          </li>
        </ul>
        {renderSearchBar()}
      </div>
    </nav>
  )
}

export default withRouter(NavBar)