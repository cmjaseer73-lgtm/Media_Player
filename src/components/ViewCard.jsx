import { useState } from 'react'
import { Modal, Ratio } from 'react-bootstrap'
import { toast } from 'react-toastify'
import { deleteVedioAPI, saveHistoryAPI } from '../services/allApi'
import { getAutoplayEmbedUrl, getYouTubeThumbnail, toYouTubeWatchUrl } from '../utils/youtube'

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#13131c"/><circle cx="320" cy="180" r="46" fill="#232336"/><polygon points="308,158 346,180 308,202" fill="#8b5cf6"/></svg>`
  )

function ViewCard({
  display,
  setdeletevedio,
  insideCategory = false,
  onDragStartCustom,
  onRemoveFromCategory,
}) {
  const [show, setShow] = useState(false)
  const [imgSrc, setImgSrc] = useState(
    display?.imageURL || getYouTubeThumbnail(display?.youtubeURL) || FALLBACK_SVG
  )

  const handleClose = () => setShow(false)

  const handleShow = async () => {
    setShow(true)
    const { caption, youtubeURL } = display || {}
    if (!caption || !youtubeURL) return
    const playDate = new Date().toLocaleString()
    try {
      await saveHistoryAPI({ caption, youtubeURL, playDate })
    } catch {
      // Non-blocking history logging
    }
  }

  const handleRemoveVedio = async (vedioId) => {
    try {
      const cardDeleted = await deleteVedioAPI(vedioId)
      if (cardDeleted?.status >= 200 && cardDeleted.status < 300) {
        setdeletevedio?.(cardDeleted)
        toast.info(`Removed "${display?.caption}"`)
      } else {
        toast.error('Could not delete video.')
      }
    } catch {
      toast.error('Server error while deleting video.')
    }
  }

  const handleDragStart = (e) => {
    if (onDragStartCustom) {
      onDragStartCustom(e)
      return
    }
    e.dataTransfer.setData('vediodetails', JSON.stringify(display))
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleImgError = () => {
    const ytThumb = getYouTubeThumbnail(display?.youtubeURL)
    if (ytThumb && imgSrc !== ytThumb) {
      setImgSrc(ytThumb)
    } else if (imgSrc !== FALLBACK_SVG) {
      setImgSrc(FALLBACK_SVG)
    }
  }

  const watchUrl = toYouTubeWatchUrl(display?.youtubeURL)

  return (
    <>
      {insideCategory ? (
        <div
          className="mp-mini-video-card"
          draggable
          onDragStart={handleDragStart}
          title="Drag back to All Videos or click to play"
        >
          <div
            className="mp-mini-thumb-wrap"
            onClick={handleShow}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleShow()}
            aria-label={`Play ${display?.caption}`}
          >
            <img src={imgSrc} alt={display?.caption} onError={handleImgError} />
            <div className="mp-mini-play-overlay">
              <i className="fa-solid fa-play"></i>
            </div>
          </div>

          <span
            className="mp-mini-title"
            onClick={handleShow}
            title={display?.caption}
          >
            {display?.caption}
          </span>

          {onRemoveFromCategory && (
            <button
              type="button"
              className="mp-btn-icon accent"
              onClick={onRemoveFromCategory}
              title="Move back to All Videos"
              aria-label={`Move ${display?.caption} back to library`}
              style={{ width: 28, height: 28 }}
            >
              <i className="fa-solid fa-arrow-left-long fa-xs"></i>
            </button>
          )}
        </div>
      ) : (
        <article
          className="mp-video-card"
          draggable
          onDragStart={handleDragStart}
        >
          <div
            className="mp-video-thumb-wrap"
            onClick={handleShow}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleShow()}
            aria-label={`Play ${display?.caption}`}
          >
            <img
              src={imgSrc}
              alt={display?.caption}
              className="mp-video-thumb"
              onError={handleImgError}
              loading="lazy"
            />
            <span className="mp-drag-badge" title="Drag to a category">
              <i className="fa-solid fa-grip-vertical me-1"></i>
              Drag
            </span>
            <div className="mp-video-overlay">
              <span className="mp-play-circle">
                <i className="fa-solid fa-play ms-1"></i>
              </span>
            </div>
          </div>

          <div className="mp-video-body">
            <h3
              className="mp-video-title"
              onClick={handleShow}
              title={display?.caption}
            >
              {display?.caption}
            </h3>

            <button
              type="button"
              onClick={() => handleRemoveVedio(display?.id)}
              className="mp-btn-icon danger flex-shrink-0"
              title="Delete video"
              aria-label={`Delete ${display?.caption}`}
            >
              <i className="fa-regular fa-trash-can fa-sm"></i>
            </button>
          </div>
        </article>
      )}

      {/* Video Player Modal */}
      <Modal
        show={show}
        onHide={handleClose}
        size="lg"
        centered
        dialogClassName="mp-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title className="d-flex align-items-center gap-2 text-truncate pe-2">
            <i className="fa-solid fa-circle-play" style={{ color: '#8b5cf6' }}></i>
            <span className="text-truncate">{display?.caption}</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0 bg-black">
          {show && (
            <Ratio aspectRatio="16x9">
              <iframe
                src={getAutoplayEmbedUrl(display?.youtubeURL)}
                title={display?.caption || 'YouTube video player'}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </Ratio>
          )}
        </Modal.Body>
        <Modal.Footer className="justify-content-between">
          <a
            href={watchUrl}
            target="_blank"
            rel="noreferrer"
            className="mp-btn-secondary py-1 px-3 small"
          >
            <i className="fa-brands fa-youtube text-danger"></i>
            <span>Open on YouTube</span>
          </a>
          <button
            type="button"
            className="mp-btn-secondary py-1 px-3 small"
            onClick={handleClose}
          >
            Close Player
          </button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default ViewCard
