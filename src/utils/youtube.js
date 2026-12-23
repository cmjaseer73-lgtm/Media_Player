/**
 * Extract an 11-character YouTube video ID from common YouTube URL formats.
 * Supports: watch?v=, youtu.be/, embed/, shorts/, live/
 */
export function extractYouTubeId(url) {
  if (!url || typeof url !== 'string') return null
  const trimmed = url.trim()

  const patterns = [
    /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
  ]

  for (const pattern of patterns) {
    const match = trimmed.match(pattern)
    if (match && match[1]) return match[1]
  }

  return null
}

/**
 * Build a clean YouTube embed URL from a raw URL or return null if invalid.
 */
export function toYouTubeEmbedUrl(url) {
  const id = extractYouTubeId(url)
  return id ? `https://www.youtube.com/embed/${id}` : null
}

/**
 * Build a standard YouTube watch URL from an embed/raw URL.
 */
export function toYouTubeWatchUrl(url) {
  const id = extractYouTubeId(url)
  return id ? `https://www.youtube.com/watch?v=${id}` : url
}

/**
 * Build a thumbnail URL for a YouTube video ID or URL.
 */
export function getYouTubeThumbnail(url) {
  const id = extractYouTubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : ''
}

/**
 * Return a safe autoplay embed URL for the iframe player.
 */
export function getAutoplayEmbedUrl(embedUrl) {
  if (!embedUrl) return ''
  const sep = embedUrl.includes('?') ? '&' : '?'
  return `${embedUrl}${sep}autoplay=1&rel=0`
}
