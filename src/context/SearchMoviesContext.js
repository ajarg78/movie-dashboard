import React from 'react'

const SearchMoviesContext = React.createContext({
  searchResponse: {},
  apiStatus: 'INITIAL',
  onTriggerSearchingQuery: () => {},
  searchInput: '',
  onChangeSearchInput: () => {},
})

export default SearchMoviesContext
