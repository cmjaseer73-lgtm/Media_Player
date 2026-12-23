import { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import ViewCard from './ViewCard'
import { addVedioAPI, getVedioAPI, updateCategoryAPI } from '../services/allApi'

function View({
  addVedioDetails,
  deleteResponse,
  setdltResponsefromView,
  searchQuery = '',
  onClearSearch,
  onCountChange,
}) {
  const [deletevedio, setdeletevedio] = useState({})
  const [allvedios, setallvedios] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDragOver, setIsDragOver] = useState(false)

  const allVedios = useCallback(async () => {
    try {
      const result = await getVedioAPI()
      if (result?.status >= 200 && result.status < 300) {
        const list = Array.isArray(result.data) ? result.data : []
        setallvedios(list)
        onCountChange?.(list.length)
      }
    } catch {
      toast.error('Unable to load videos from server.')
    } finally {
      setLoading(false)
    }
  }, [onCountChange])

  useEffect(() => {
    allVedios()
  }, [allVedios, addVedioDetails, deletevedio, deleteResponse])

  const handleDropVideo = async (e) => {
    e.preventDefault()
    setIsDragOver(false)

    const raw = e.dataTransfer.getData('dataformat')
    if (!raw) return

    try {
      const { vediodetails, categorydetails } = JSON.parse(raw)
      if (!vediodetails || !categorydetails) return

      const updatedCategoryPayload = {
        ...categorydetails,
        allVedios: (categorydetails.allVedios || []).filter(
          (video) => video.id !== vediodetails.id
        ),
      }

      const updatedCategory = await updateCategoryAPI(
        categorydetails.id,
        updatedCategoryPayload
      )

      if (updatedCategory?.status >= 200 && updatedCategory.status < 300) {
        setdltResponsefromView(updatedCategory)
        const { id, ...videoWithoutId } = vediodetails
        void id
        await addVedioAPI(videoWithoutId)
        toast.success(`Moved "${vediodetails.caption}" back to All Videos`)
        allVedios()
      }
    } catch {
      toast.error('Failed to move video back to library.')
    }
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredVideos = normalizedQuery
    ? allvedios.filter((video) =>
        video?.caption?.toLowerCase().includes(normalizedQuery)
      )
    : allvedios

  return (
    <section
      className={`mp-panel ${isDragOver ? 'drag-over' : ''}`}
      onDrop={handleDropVideo}
      onDragOver={(e) => {
        e.preventDefault()
        if (e.dataTransfer.types.includes('dataformat')) {
          setIsDragOver(true)
        }
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsDragOver(false)
        }
      }}
    >
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex align-items-center gap-2">
          <h2 className="h5 fw-bold mb-0">All Videos</h2>
          <span className="mp-count-badge">{filteredVideos.length}</span>
        </div>

        {isDragOver && (
          <span className="small fw-semibold" style={{ color: '#c4b5fd' }}>
            <i className="fa-solid fa-download me-1"></i>
            Drop to return to Library
          </span>
        )}
      </div>

      {loading ? (
        <div className="mp-video-grid">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="mp-video-card" style={{ cursor: 'default' }}>
              <div className="mp-skeleton" style={{ aspectRatio: '16 / 9', borderRadius: 0 }}></div>
              <div className="p-3 d-flex justify-content-between align-items-center gap-2">
                <div className="mp-skeleton" style={{ height: 14, width: '68%' }}></div>
                <div className="mp-skeleton" style={{ height: 24, width: 24 }}></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredVideos.length > 0 ? (
        <div className="mp-video-grid">
          {filteredVideos.map((video) => (
            <ViewCard
              key={video.id}
              display={video}
              setdeletevedio={setdeletevedio}
            />
          ))}
        </div>
      ) : allvedios.length > 0 && normalizedQuery ? (
        <div className="mp-empty-state">
          <div className="mp-empty-icon">
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
          <h3 className="h6 fw-bold mb-1">No matching videos</h3>
          <p className="mp-text-secondary small mb-3">
            Nothing matched &ldquo;{searchQuery}&rdquo;. Try another keyword.
          </p>
          <button
            type="button"
            className="mp-btn-secondary py-1 px-3 small"
            onClick={onClearSearch}
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="mp-empty-state">
          <div className="mp-empty-icon">
            <i className="fa-solid fa-film"></i>
          </div>
          <h3 className="h6 fw-bold mb-1">Your library is empty</h3>
          <p className="mp-text-secondary small mb-0">
            Click <strong>Add Video</strong> above to add your first YouTube video,
            or drag one back from a category.
          </p>
        </div>
      )}
    </section>
  )
}

export default View
