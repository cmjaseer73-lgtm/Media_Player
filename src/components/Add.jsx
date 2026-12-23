import { useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { toast } from 'react-toastify'
import { addVedioAPI } from '../services/allApi'
import { getYouTubeThumbnail, toYouTubeEmbedUrl } from '../utils/youtube'

const INITIAL_FORM = { caption: '', imageURL: '', youtubeURL: '' }

function Add({ setaddVedioDetails }) {
  const [vedioDetails, setVedioDetails] = useState(INITIAL_FORM)
  const [rawYoutubeUrl, setRawYoutubeUrl] = useState('')
  const [isInvalidURL, setisInvalidURL] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [show, setShow] = useState(false)
  const [previewError, setPreviewError] = useState(false)

  const resetForm = () => {
    setVedioDetails(INITIAL_FORM)
    setRawYoutubeUrl('')
    setisInvalidURL(false)
    setPreviewError(false)
  }

  const handleClose = () => {
    setShow(false)
    resetForm()
  }

  const handleShow = () => setShow(true)

  const handleYoutubeChange = (url) => {
    setRawYoutubeUrl(url)
    setPreviewError(false)

    if (!url.trim()) {
      setVedioDetails((prev) => ({ ...prev, youtubeURL: '' }))
      setisInvalidURL(false)
      return
    }

    const embedUrl = toYouTubeEmbedUrl(url)
    if (embedUrl) {
      const autoThumb = getYouTubeThumbnail(url)
      setVedioDetails((prev) => ({
        ...prev,
        youtubeURL: embedUrl,
        imageURL: prev.imageURL || autoThumb,
      }))
      setisInvalidURL(false)
    } else {
      setVedioDetails((prev) => ({ ...prev, youtubeURL: '' }))
      setisInvalidURL(true)
    }
  }

  const handleUpload = async (e) => {
    e.preventDefault()
    const caption = vedioDetails.caption.trim()
    const imageURL = vedioDetails.imageURL.trim()
    const youtubeURL = vedioDetails.youtubeURL.trim()

    if (!caption || !youtubeURL) {
      toast.warning('Please enter a video title and a valid YouTube URL.')
      return
    }

    const finalImageURL = imageURL || getYouTubeThumbnail(youtubeURL)
    if (!finalImageURL) {
      toast.warning('Please provide a thumbnail image URL.')
      return
    }

    setIsSubmitting(true)
    try {
      const result = await addVedioAPI({ caption, imageURL: finalImageURL, youtubeURL })
      if (result?.status >= 200 && result.status < 300) {
        setaddVedioDetails(result)
        toast.success(`"${result.data.caption}" added to your library`)
        handleClose()
      } else {
        toast.error('Failed to add video. Please try again.')
      }
    } catch {
      toast.error('Unable to reach server. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const effectivePreview = vedioDetails.imageURL.trim()

  return (
    <>
      <button type="button" className="mp-btn-primary" onClick={handleShow}>
        <i className="fa-solid fa-plus fa-sm"></i>
        <span>Add Video</span>
      </button>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={!isSubmitting}
        centered
        dialogClassName="mp-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title className="d-flex align-items-center gap-2">
            <span
              className="mp-feature-icon violet mb-0"
              style={{ width: 34, height: 34, fontSize: '0.9rem', borderRadius: 10 }}
            >
              <i className="fa-solid fa-cloud-arrow-up"></i>
            </span>
            <span>Add New Video</span>
          </Modal.Title>
        </Modal.Header>

        <form onSubmit={handleUpload}>
          <Modal.Body>
            <p className="mp-text-secondary small mb-3">
              Paste a YouTube link and give your video a title. We&apos;ll automatically
              generate a thumbnail preview for you.
            </p>

            <div className="mb-3">
              <label htmlFor="video-caption" className="mp-input-label">
                Video Title <span className="text-danger">*</span>
              </label>
              <input
                id="video-caption"
                type="text"
                className="mp-input"
                placeholder="e.g. Lofi Beats to Focus"
                value={vedioDetails.caption}
                onChange={(e) =>
                  setVedioDetails((prev) => ({ ...prev, caption: e.target.value }))
                }
                autoFocus
              />
            </div>

            <div className="mb-3">
              <label htmlFor="video-youtube-url" className="mp-input-label">
                YouTube URL <span className="text-danger">*</span>
              </label>
              <input
                id="video-youtube-url"
                type="text"
                className={`mp-input ${isInvalidURL ? 'is-invalid' : ''}`}
                placeholder="https://www.youtube.com/watch?v=... or youtu.be/..."
                value={rawYoutubeUrl}
                onChange={(e) => handleYoutubeChange(e.target.value)}
              />
              {isInvalidURL && (
                <div className="small text-danger mt-1 d-flex align-items-center gap-1">
                  <i className="fa-solid fa-circle-exclamation"></i>
                  <span>Please enter a valid YouTube watch, short, shorts, or embed URL.</span>
                </div>
              )}
              {vedioDetails.youtubeURL && !isInvalidURL && (
                <div className="small mt-1 d-flex align-items-center gap-1" style={{ color: '#34d399' }}>
                  <i className="fa-solid fa-circle-check"></i>
                  <span>Valid YouTube link detected</span>
                </div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="video-image-url" className="mp-input-label">
                Thumbnail Image URL <span className="mp-text-muted fw-normal">(auto-filled from YouTube)</span>
              </label>
              <input
                id="video-image-url"
                type="text"
                className="mp-input"
                placeholder="https://example.com/thumbnail.jpg"
                value={vedioDetails.imageURL}
                onChange={(e) => {
                  setPreviewError(false)
                  setVedioDetails((prev) => ({ ...prev, imageURL: e.target.value }))
                }}
              />
            </div>

            <div>
              <span className="mp-input-label">Thumbnail Preview</span>
              <div className="mp-preview-box">
                {effectivePreview && !previewError ? (
                  <img
                    src={effectivePreview}
                    alt="Thumbnail preview"
                    onError={() => setPreviewError(true)}
                  />
                ) : (
                  <div className="text-center mp-text-muted small px-3">
                    <i className="fa-regular fa-image fa-2x mb-2 d-block opacity-50"></i>
                    <span>
                      {previewError
                        ? 'Could not load image preview. Check the URL.'
                        : 'Paste a YouTube or image URL to preview'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Modal.Body>

          <Modal.Footer>
            <button
              type="button"
              className="mp-btn-secondary"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="mp-btn-primary"
              disabled={isSubmitting || isInvalidURL}
            >
              {isSubmitting ? (
                <>
                  <Spinner animation="border" size="sm" />
                  <span>Adding...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-plus fa-sm"></i>
                  <span>Add to Library</span>
                </>
              )}
            </button>
          </Modal.Footer>
        </form>
      </Modal>
    </>
  )
}

export default Add
