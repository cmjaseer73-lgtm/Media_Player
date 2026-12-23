import { useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Add from '../components/Add'
import View from '../components/View'
import Category from '../components/Category'

function Home() {
  const [addVedioDetails, setaddVedioDetails] = useState({})
  const [dltResponsefromCategory, setdltResponsefromCategory] = useState({})
  const [dltResponsefromView, setdltResponsefromView] = useState({})
  const [searchQuery, setSearchQuery] = useState('')
  const [videoCount, setVideoCount] = useState(0)
  const [categoryCount, setCategoryCount] = useState(0)

  return (
    <Container className="pb-5">
      {/* Page Header */}
      <div className="mp-page-header">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
          <div>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
              <h1 className="h3 fw-bold mb-0">Video Library</h1>
              <span className="mp-stat-pill">
                <i className="fa-solid fa-film fa-xs" style={{ color: '#a78bfa' }}></i>
                <strong>{videoCount}</strong> videos
              </span>
              <span className="mp-stat-pill">
                <i className="fa-solid fa-layer-group fa-xs" style={{ color: '#22d3ee' }}></i>
                <strong>{categoryCount}</strong> categories
              </span>
            </div>
            <p className="mp-text-secondary small mb-0">
              Click any video to stream, or drag cards into categories on the right to organize.
            </p>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <Add setaddVedioDetails={setaddVedioDetails} />
            <Link to="/history" className="mp-btn-secondary">
              <i className="fa-solid fa-clock-rotate-left fa-sm"></i>
              <span>Watch History</span>
            </Link>
          </div>
        </div>

        {/* Search & Helper Bar */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mt-4">
          <div className="mp-search-wrap">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input
              type="text"
              className="mp-search-input"
              placeholder="Search videos by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search videos"
            />
            {searchQuery && (
              <button
                type="button"
                className="mp-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <i className="fa-solid fa-xmark fa-sm"></i>
              </button>
            )}
          </div>

          <div className="small mp-text-muted d-none d-md-flex align-items-center gap-2">
            <i className="fa-solid fa-circle-info"></i>
            <span>Tip: Drag videos back and forth between Library and Categories</span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <Row className="g-4 align-items-start">
        <Col lg={8}>
          <View
            addVedioDetails={addVedioDetails}
            deleteResponse={dltResponsefromCategory}
            setdltResponsefromView={setdltResponsefromView}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onCountChange={setVideoCount}
          />
        </Col>

        <Col lg={4}>
          <div className="mp-sticky-sidebar">
            <Category
              deleteFromCategory={setdltResponsefromCategory}
              dltResponsefromView={dltResponsefromView}
              onCountChange={setCategoryCount}
            />
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default Home
