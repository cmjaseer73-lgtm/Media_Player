import { useCallback, useEffect, useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { toast } from 'react-toastify'
import {
  addCategoryAPI,
  addVedioAPI,
  deleteCategoryAPI,
  deleteVedioAPI,
  getCategoryAPI,
  updateCategoryAPI,
} from '../services/allApi'
import ViewCard from './ViewCard'

function Category({ deleteFromCategory, dltResponsefromView, onCountChange }) {
  const [category, setcategory] = useState('')
  const [getCategory, setgetCategory] = useState([])
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [dragOverCatId, setDragOverCatId] = useState(null)
  const [show, setShow] = useState(false)

  const GetCategory = useCallback(async () => {
    try {
      const result = await getCategoryAPI()
      if (result?.status >= 200 && result.status < 300) {
        const list = Array.isArray(result.data) ? result.data : []
        setgetCategory(list)
        onCountChange?.(list.length)
      }
    } catch {
      toast.error('Unable to load categories.')
    } finally {
      setLoading(false)
    }
  }, [onCountChange])

  useEffect(() => {
    GetCategory()
  }, [GetCategory, dltResponsefromView])

  const handleClose = () => {
    setShow(false)
    setcategory('')
  }

  const handleShow = () => setShow(true)

  const addCategory = async (e) => {
    e.preventDefault()
    const trimmed = category.trim()
    if (!trimmed) {
      toast.warning('Please enter a category name.')
      return
    }

    setIsSubmitting(true)
    try {
      const result = await addCategoryAPI({ category: trimmed, allVedios: [] })
      if (result?.status >= 200 && result.status < 300) {
        toast.success(`Category "${trimmed}" created`)
        handleClose()
        GetCategory()
      } else {
        toast.error('Could not create category.')
      }
    } catch {
      toast.error('Server error while creating category.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const Deletecategory = async (catId, catName) => {
    try {
      const result = await deleteCategoryAPI(catId)
      if (result?.status >= 200 && result.status < 300) {
        toast.info(`Deleted category "${catName}"`)
        GetCategory()
      } else {
        toast.error('Could not delete category.')
      }
    } catch {
      toast.error('Server error while deleting category.')
    }
  }

  const vediodropped = async (e, catid) => {
    e.preventDefault()
    setDragOverCatId(null)

    const raw = e.dataTransfer.getData('vediodetails')
    if (!raw) return

    try {
      const droppedData = JSON.parse(raw)
      const selectedCategory = getCategory.find((cat) => cat.id === catid)
      if (!selectedCategory) return

      const existing = selectedCategory.allVedios || []
      if (existing.some((v) => v.youtubeURL === droppedData.youtubeURL && v.caption === droppedData.caption)) {
        toast.info('This video is already in that category.')
        return
      }

      const updatedCategoryPayload = {
        ...selectedCategory,
        allVedios: [...existing, droppedData],
      }

      const updateCategory = await updateCategoryAPI(catid, updatedCategoryPayload)
      if (updateCategory?.status >= 200 && updateCategory.status < 300) {
        const deletedvideo = await deleteVedioAPI(droppedData?.id)
        deleteFromCategory(deletedvideo)
        toast.success(`Added to "${selectedCategory.category}"`)
        GetCategory()
      }
    } catch {
      toast.error('Failed to add video to category.')
    }
  }

  const moveBackToLibrary = async (video, cat) => {
    try {
      const updatedCategoryPayload = {
        ...cat,
        allVedios: (cat.allVedios || []).filter((item) => item.id !== video.id),
      }
      const updated = await updateCategoryAPI(cat.id, updatedCategoryPayload)
      if (updated?.status >= 200 && updated.status < 300) {
        const { id, ...videoWithoutId } = video
        void id
        const added = await addVedioAPI(videoWithoutId)
        deleteFromCategory(added)
        toast.success(`Moved "${video.caption}" back to Library`)
        GetCategory()
      }
    } catch {
      toast.error('Failed to move video back to Library.')
    }
  }

  const videoDragStart = (e, vediodetails, categorydetails) => {
    const info = { vediodetails, categorydetails }
    e.dataTransfer.setData('dataformat', JSON.stringify(info))
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <section className="mp-panel">
      <div className="d-flex justify-content-between align-items-center mb-3 gap-2">
        <div className="d-flex align-items-center gap-2">
          <h2 className="h5 fw-bold mb-0">Categories</h2>
          <span className="mp-count-badge">{getCategory.length}</span>
        </div>

        <button
          type="button"
          className="mp-btn-secondary py-1 px-3 small"
          onClick={handleShow}
        >
          <i className="fa-solid fa-plus fa-xs"></i>
          <span>New</span>
        </button>
      </div>

      {loading ? (
        <div className="d-flex flex-column gap-3">
          {[1, 2].map((n) => (
            <div key={n} className="mp-category-card">
              <div className="mp-skeleton mb-2" style={{ height: 18, width: '55%' }}></div>
              <div className="mp-skeleton" style={{ height: 48, width: '100%' }}></div>
            </div>
          ))}
        </div>
      ) : getCategory.length > 0 ? (
        <div className="d-flex flex-column gap-3">
          {getCategory.map((cat) => {
            const isOver = dragOverCatId === cat.id
            const videos = cat.allVedios || []
            return (
              <div
                key={cat.id}
                className={`mp-category-card ${isOver ? 'drag-over' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault()
                  if (e.dataTransfer.types.includes('vediodetails')) {
                    setDragOverCatId(cat.id)
                  }
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setDragOverCatId(null)
                  }
                }}
                onDrop={(e) => vediodropped(e, cat.id)}
              >
                <div className="d-flex justify-content-between align-items-center mb-2 gap-2">
                  <div className="d-flex align-items-center gap-2 min-w-0">
                    <i
                      className="fa-solid fa-folder-open fa-sm flex-shrink-0"
                      style={{ color: isOver ? '#22d3ee' : '#a78bfa' }}
                    ></i>
                    <h3 className="h6 fw-bold mb-0 text-truncate" title={cat.category}>
                      {cat.category}
                    </h3>
                    <span className="mp-count-badge flex-shrink-0">{videos.length}</span>
                  </div>

                  <button
                    type="button"
                    className="mp-btn-icon danger flex-shrink-0"
                    onClick={() => Deletecategory(cat.id, cat.category)}
                    title="Delete category"
                    aria-label={`Delete category ${cat.category}`}
                    style={{ width: 30, height: 30 }}
                  >
                    <i className="fa-regular fa-trash-can fa-xs"></i>
                  </button>
                </div>

                {videos.length > 0 ? (
                  <div className="d-flex flex-column gap-2 mt-2">
                    {videos.map((video, idx) => (
                      <ViewCard
                        key={`${cat.id}-${video.id ?? idx}`}
                        display={video}
                        insideCategory
                        onDragStartCustom={(e) => videoDragStart(e, video, cat)}
                        onRemoveFromCategory={() => moveBackToLibrary(video, cat)}
                      />
                    ))}
                    {isOver && (
                      <div className="mp-drop-hint py-2">
                        <i className="fa-solid fa-plus me-1"></i>
                        Release to add here
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mp-drop-hint mt-2">
                    <i className="fa-solid fa-arrow-down d-block mb-1 opacity-75"></i>
                    <span>{isOver ? 'Release to drop video here' : 'Drag & drop videos here'}</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <div className="mp-empty-state py-4">
          <div className="mp-empty-icon" style={{ width: 48, height: 48, fontSize: '1.1rem' }}>
            <i className="fa-solid fa-folder-plus"></i>
          </div>
          <h3 className="h6 fw-bold mb-1">No categories yet</h3>
          <p className="mp-text-secondary small mb-3">
            Create playlists like Music, Movies, or Favorites to sort your videos.
          </p>
          <button
            type="button"
            className="mp-btn-secondary py-1 px-3 small"
            onClick={handleShow}
          >
            <i className="fa-solid fa-plus fa-xs"></i>
            <span>Create Category</span>
          </button>
        </div>
      )}

      {/* Add Category Modal */}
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
              className="mp-feature-icon cyan mb-0"
              style={{ width: 34, height: 34, fontSize: '0.9rem', borderRadius: 10 }}
            >
              <i className="fa-solid fa-folder-plus"></i>
            </span>
            <span>Create Category</span>
          </Modal.Title>
        </Modal.Header>

        <form onSubmit={addCategory}>
          <Modal.Body>
            <label htmlFor="category-name-input" className="mp-input-label">
              Category Name
            </label>
            <input
              id="category-name-input"
              type="text"
              className="mp-input"
              placeholder="e.g. Favorites, Music Videos, Tutorials"
              value={category}
              onChange={(e) => setcategory(e.target.value)}
              autoFocus
            />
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
            <button type="submit" className="mp-btn-primary" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Spinner animation="border" size="sm" />
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-plus fa-sm"></i>
                  <span>Create Category</span>
                </>
              )}
            </button>
          </Modal.Footer>
        </form>
      </Modal>
    </section>
  )
}

export default Category
