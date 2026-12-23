import { useEffect, useState } from 'react'
import { Container, Modal, Ratio, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { deleteHistoryAPI, getHistoryAPI } from '../services/allApi'
import {
  getAutoplayEmbedUrl,
  getYouTubeThumbnail,
  toYouTubeWatchUrl,
} from '../utils/youtube'

function History() {
  const [history, sethistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeVideo, setActiveVideo] = useState(null)
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [isClearing, setIsClearing] = useState(false)

  useEffect(() => {
    gethistory()
  }, [])

  const gethistory = async () => {
    try {
      const result = await getHistoryAPI()
      if (result?.status >= 200 && result.status < 300) {
        sethistory(Array.isArray(result.data) ? result.data : [])
      }
    } catch {
      toast.error('Unable to load watch history.')
    } finally {
      setLoading(false)
    }
  }

  const DeleteHistory = async (vedioId, caption) => {
    try {
      const result = await deleteHistoryAPI(vedioId)
      if (result?.status >= 200 && result.status < 300) {
        sethistory((prev) => prev.filter((item) => item.id !== vedioId))
        toast.info(`Removed "${caption || 'entry'}" from history`)
      } else {
        toast.error('Could not remove entry.')
      }
    } catch {
      toast.error('Server error while deleting history.')
    }
  }

  const handleClearAll = async () => {
    setIsClearing(true)
    try {
      await Promise.all(history.map((item) => deleteHistoryAPI(item.id)))
      sethistory([])
      setShowClearConfirm(false)
      toast.success('Watch history cleared')
    } catch {
      toast.error('Failed to clear some history entries.')
      gethistory()
    } finally {
      setIsClearing(false)
    }
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredHistory = normalizedQuery
    ? history.filter((item) =>
        item?.caption?.toLowerCase().includes(normalizedQuery)
      )
    : history

  return (
    <Container className="pb-5">
      {/* Page Header */}
      <div className="mp-page-header">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
          <div>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
              <h1 className="h3 fw-bold mb-0">Watch History</h1>
              <span className="mp-stat-pill">
                <i className="fa-solid fa-clock-rotate-left fa-xs" style={{ color: '#34d399' }}></i>
                <strong>{history.length}</strong> watched
              </span>
            </div>
            <p className="mp-text-secondary small mb-0">
              Review every video you have played, replay favorites instantly, or clear entries.
            </p>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            {history.length > 0 && (
              <button
                type="button"
                className="mp-btn-secondary"
                onClick={() => setShowClearConfirm(true)}
                style={{ color: '#f87171', borderColor: 'rgba(239, 68, 68, 0.28)' }}
              >
                <i className="fa-regular fa-trash-can fa-sm"></i>
                <span>Clear All</span>
              </button>
            )}
            <Link to="/home" className="mp-btn-primary">
              <i className="fa-solid fa-arrow-left fa-sm"></i>
              <span>Back to Library</span>
            </Link>
          </div>
        </div>

        {history.length > 0 && (
          <div className="mt-4">
            <div className="mp-search-wrap">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                className="mp-search-input"
                placeholder="Filter watch history..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter watch history"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="mp-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear filter"
                >
                  <i className="fa-solid fa-xmark fa-sm"></i>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* History Content */}
      {loading ? (
        <div className="mp-table-card p-3">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="d-flex align-items-center gap-3 py-3 border-bottom"
              style={{ borderColor: 'rgba(255,255,255,0.05)' }}
            >
              <div className="mp-skeleton" style={{ width: 28, height: 16 }}></div>
              <div className="mp-skeleton" style={{ width: 64, height: 36 }}></div>
              <div className="mp-skeleton flex-grow-1" style={{ height: 16, maxWidth: 260 }}></div>
              <div className="mp-skeleton d-none d-md-block" style={{ width: 160, height: 16 }}></div>
            </div>
          ))}
        </div>
      ) : filteredHistory.length > 0 ? (
        <div className="mp-table-card">
          <div className="table-responsive">
            <table className="mp-table">
              <thead>
                <tr>
                  <th style={{ width: 64 }}>#</th>
                  <th>Video</th>
                  <th>Source Link</th>
                  <th>Watched At</th>
                  <th className="text-end" style={{ width: 130 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((vedio, index) => {
                  const thumb = getYouTubeThumbnail(vedio.youtubeURL)
                  const watchUrl = toYouTubeWatchUrl(vedio.youtubeURL)
                  return (
                    <tr key={vedio.id ?? index}>
                      <td className="mp-text-muted mp-tabular">{index + 1}</td>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          {thumb ? (
                            <img
                              src={thumb}
                              alt={vedio.caption}
                              className="mp-history-thumb"
                              onClick={() => setActiveVideo(vedio)}
                              style={{ cursor: 'pointer' }}
                            />
                          ) : (
                            <div
                              className="mp-history-thumb d-flex align-items-center justify-content-center mp-text-muted"
                              onClick={() => setActiveVideo(vedio)}
                              style={{ cursor: 'pointer' }}
                            >
                              <i className="fa-solid fa-play fa-xs"></i>
                            </div>
                          )}
                          <span
                            className="fw-semibold"
                            style={{ cursor: 'pointer' }}
                            onClick={() => setActiveVideo(vedio)}
                          >
                            {vedio.caption}
                          </span>
                        </div>
                      </td>
                      <td>
                        <a
                          href={watchUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mp-url-chip"
                          title={watchUrl}
                        >
                          <i className="fa-brands fa-youtube fa-sm"></i>
                          <span className="text-truncate">{watchUrl}</span>
                        </a>
                      </td>
                      <td className="mp-text-secondary mp-tabular text-nowrap">
                        <i className="fa-regular fa-clock me-2 opacity-75"></i>
                        {vedio.playDate}
                      </td>
                      <td>
                        <div className="d-flex justify-content-end gap-1">
                          <button
                            type="button"
                            className="mp-btn-icon accent"
                            onClick={() => setActiveVideo(vedio)}
                            title="Replay video"
                            aria-label={`Replay ${vedio.caption}`}
                          >
                            <i className="fa-solid fa-play fa-xs"></i>
                          </button>
                          <button
                            type="button"
                            className="mp-btn-icon danger"
                            onClick={() => DeleteHistory(vedio.id, vedio.caption)}
                            title="Remove from history"
                            aria-label={`Remove ${vedio.caption} from history`}
                          >
                            <i className="fa-regular fa-trash-can fa-sm"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : history.length > 0 && normalizedQuery ? (
        <div className="mp-empty-state">
          <div className="mp-empty-icon">
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
          <h2 className="h6 fw-bold mb-1">No matching history entries</h2>
          <p className="mp-text-secondary small mb-3">
            No watched videos matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            className="mp-btn-secondary py-1 px-3 small"
            onClick={() => setSearchQuery('')}
          >
            Clear filter
          </button>
        </div>
      ) : (
        <div className="mp-empty-state">
          <div className="mp-empty-icon">
            <i className="fa-solid fa-clock-rotate-left"></i>
          </div>
          <h2 className="h5 fw-bold mb-2">No videos watched yet</h2>
          <p className="mp-text-secondary small mx-auto mb-4" style={{ maxWidth: 380 }}>
            Whenever you stream a video from your library, it will automatically
            appear here with the time you watched it.
          </p>
          <Link to="/home" className="mp-btn-primary">
            <i className="fa-solid fa-film fa-sm"></i>
            <span>Browse Video Library</span>
          </Link>
        </div>
      )}

      {/* Replay Video Modal */}
      <Modal
        show={Boolean(activeVideo)}
        onHide={() => setActiveVideo(null)}
        size="lg"
        centered
        dialogClassName="mp-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title className="d-flex align-items-center gap-2 text-truncate pe-2">
            <i className="fa-solid fa-circle-play" style={{ color: '#8b5cf6' }}></i>
            <span className="text-truncate">{activeVideo?.caption}</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0 bg-black">
          {activeVideo && (
            <Ratio aspectRatio="16x9">
              <iframe
                src={getAutoplayEmbedUrl(activeVideo.youtubeURL)}
                title={activeVideo.caption || 'YouTube video player'}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </Ratio>
          )}
        </Modal.Body>
        <Modal.Footer className="justify-content-between">
          <span className="small mp-text-muted">
            Last played: {activeVideo?.playDate}
          </span>
          <button
            type="button"
            className="mp-btn-secondary py-1 px-3 small"
            onClick={() => setActiveVideo(null)}
          >
            Close
          </button>
        </Modal.Footer>
      </Modal>

      {/* Clear All Confirmation Modal */}
      <Modal
        show={showClearConfirm}
        onHide={() => !isClearing && setShowClearConfirm(false)}
        centered
        dialogClassName="mp-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Clear Watch History?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mp-text-secondary mb-0">
            This will permanently remove all <strong>{history.length}</strong> entries
            from your watch history. Your saved videos and categories will not be affected.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <button
            type="button"
            className="mp-btn-secondary"
            onClick={() => setShowClearConfirm(false)}
            disabled={isClearing}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger fw-semibold px-3"
            style={{ borderRadius: 10 }}
            onClick={handleClearAll}
            disabled={isClearing}
          >
            {isClearing ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Clearing...
              </>
            ) : (
              'Clear History'
            )}
          </button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}

export default History
