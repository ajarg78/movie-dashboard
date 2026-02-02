import React from 'react'
import Loader from 'react-loader-spinner'
import MovieCard from '../MovieCard'
import NavBar from '../NavBar'
import Pagination from '../Pagination'
import SearchMoviesContext from '../../context/SearchMoviesContext'
import './index.css'

const SearchQuery = () => {
  const renderEmptyView = () => (
    <div className="empty-view-container">
      <h1 className="text-white">No results found</h1>
      <p className="text-white">Don't worry, try to search again</p>
    </div>
  )

  const renderMoviesList = searchResponse => {
    const { results } = searchResponse

    if (!results || results.length === 0) {
      return renderEmptyView()
    }

    return (
      <div className="container-fluid">
        <div className="row p-0 m-0">
          {results.map(movie => (
            <div key={movie.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
              <MovieCard movieDetails={movie} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  const renderLoadingView = () => (
    <div className="loader-container">
      <Loader type="TailSpin" color="#032541" height={50} width={50} />
    </div>
  )

  const renderSearchResultViews = value => {
    const { searchResponse, apiStatus } = value

    switch (apiStatus) {
      case 'IN_PROGRESS':
        return renderLoadingView()
      case 'SUCCESS':
        return renderMoviesList(searchResponse)
      default:
        return renderEmptyView()
    }
  }

  return (
    <SearchMoviesContext.Consumer>
      {value => {
        const { searchResponse, onTriggerSearchingQuery } = value

        return (
          <>
            <NavBar />
            <div className="route-page-body">{renderSearchResultViews(value)}</div>
            {searchResponse &&
              searchResponse.totalPages &&
              searchResponse.totalPages > 0 && (
                <Pagination
                  totalPages={searchResponse.totalPages}
                  apiCallback={onTriggerSearchingQuery}
                />
              )}
          </>
        )
      }}
    </SearchMoviesContext.Consumer>
  )
}

export default SearchQuery