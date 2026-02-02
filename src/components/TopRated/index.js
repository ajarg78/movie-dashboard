import React from 'react'
import Loader from 'react-loader-spinner'
import MovieCard from '../MovieCard'
import NavBar from '../NavBar'
import Pagination from '../Pagination'
import './index.css'

class TopRated extends React.Component {
  state = {
    isLoading: true,
    topRatedMovieResponse: {},
  }

  componentDidMount() {
    this.getTopRatedMoviesResponse()
  }

  getUpdatedData = responseData => ({
    totalPages: responseData.total_pages,
    totalResults: responseData.total_results,
    results: responseData.results.map(eachMovie => ({
      id: eachMovie.id,
      posterPath: `https://image.tmdb.org/t/p/w500${eachMovie.poster_path}`,
      voteAverage: eachMovie.vote_average,
      title: eachMovie.title,
    })),
  })

  getTopRatedMoviesResponse = async (page = 1) => {
    const API_KEY = 'f32b79895b21468afbdd6d5342cbf3da'
    const apiUrl = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`

    try {
      const response = await fetch(apiUrl)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      const newData = this.getUpdatedData(data)
      this.setState({
        isLoading: false,
        topRatedMovieResponse: newData,
      })
    } catch (error) {
      console.error('Error fetching top rated movies:', error)
      this.setState({isLoading: false})
    }
  }

  renderLoadingView = () => (
    <div className="loader-container">
      <Loader type="TailSpin" color="#032541" height={50} width={50} />
    </div>
  )

  renderTopRatedMoviesList = () => {
    const {topRatedMovieResponse} = this.state
    const {results} = topRatedMovieResponse

    if (!results || results.length === 0) {
      return (
        <div className="text-center mt-5">
          <h3 className="text-white">No top rated movies found</h3>
        </div>
      )
    }

    return (
      <>
        <div className="container-fluid">
          <h1
            className="route-heading text-center mb-4"
            data-testid="topRatedHeading"
          >
            Top Rated
          </h1>
          <div className="row p-0 m-0">
            {results.map(movie => (
              <div
                key={movie.id}
                className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4"
              >
                <MovieCard movieDetails={movie} />
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }

  render() {
    const {isLoading, topRatedMovieResponse} = this.state

    return (
      <>
        <NavBar />
        <div className="route-page-body">
          {isLoading
            ? this.renderLoadingView()
            : this.renderTopRatedMoviesList()}
        </div>
        {!isLoading && topRatedMovieResponse.totalPages && (
          <Pagination
            totalPages={topRatedMovieResponse.totalPages}
            apiCallback={this.getTopRatedMoviesResponse}
          />
        )}
      </>
    )
  }
}

export default TopRated
