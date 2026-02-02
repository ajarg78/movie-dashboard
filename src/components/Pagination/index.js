import React from 'react'
import PropTypes from 'prop-types'
import './index.css'

class Pagination extends React.Component {
  state = {
    pageNo: 1,
  }

  static getDerivedStateFromProps(props, state) {
    if (props.pageNo && props.pageNo !== state.pageNo) {
      return {pageNo: props.pageNo}
    }
    return null
  }

  onNextPage = () => {
    const {apiCallback, totalPages} = this.props
    const {pageNo} = this.state

    if (pageNo < totalPages) {
      const newPageNo = pageNo + 1
      this.setState({pageNo: newPageNo}, () => {
        apiCallback(newPageNo)
      })
    }
  }

  onPrevPage = () => {
    const {apiCallback} = this.props
    const {pageNo} = this.state

    if (pageNo > 1) {
      const newPageNo = pageNo - 1
      this.setState({pageNo: newPageNo}, () => {
        apiCallback(newPageNo)
      })
    }
  }

  render() {
    const {pageNo} = this.state
    const {totalPages} = this.props

    return (
      <div className="pagination-container mb-3 d-flex justify-content-center align-items-center">
        <button
          className="control-btn"
          type="button"
          onClick={this.onPrevPage}
          disabled={pageNo <= 1}
        >
          Prev
        </button>
        <p className="page-no">
          {pageNo} of {totalPages}
        </p>
        <button
          className="control-btn"
          type="button"
          onClick={this.onNextPage}
          disabled={pageNo >= totalPages}
        >
          Next
        </button>
      </div>
    )
  }
}

Pagination.propTypes = {
  apiCallback: PropTypes.func.isRequired,
  totalPages: PropTypes.number.isRequired,
  pageNo: PropTypes.number,
}

Pagination.defaultProps = {
  pageNo: 1,
}

export default Pagination
