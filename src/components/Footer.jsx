import { useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim() || !email.includes('@')) {
      toast.warning('Please enter a valid email address.')
      return
    }
    toast.success('Thanks for reaching out! We will stay in touch.')
    setEmail('')
  }

  return (
    <footer className="mp-footer">
      <Container>
        <Row className="g-4 pb-4 border-bottom" style={{ borderColor: 'var(--mp-border)' }}>
          <Col lg={4} md={6}>
            <Link to="/" className="mp-brand mb-3">
              <span className="mp-brand-icon" aria-hidden="true">
                <i className="fa-solid fa-play"></i>
              </span>
              <span>
                Media<span className="mp-gradient-text">Player</span>
              </span>
            </Link>
            <p className="mp-text-secondary small mt-3 mb-3" style={{ maxWidth: 320, lineHeight: 1.65 }}>
              A sleek, fast workspace to collect your favorite videos, organize them
              into custom categories with drag-and-drop, and revisit your watch history anytime.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <span className="mp-stat-pill">React 19</span>
              <span className="mp-stat-pill">Vite</span>
              <span className="mp-stat-pill">Bootstrap 5</span>
            </div>
          </Col>

          <Col lg={2} md={3} sm={6}>
            <h6 className="mp-footer-heading">Navigation</h6>
            <ul className="list-unstyled d-flex flex-column gap-1 mb-0">
              <li>
                <Link to="/" className="mp-footer-link">
                  <i className="fa-solid fa-chevron-right fa-2xs mp-text-muted"></i>
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/home" className="mp-footer-link">
                  <i className="fa-solid fa-chevron-right fa-2xs mp-text-muted"></i>
                  Video Library
                </Link>
              </li>
              <li>
                <Link to="/history" className="mp-footer-link">
                  <i className="fa-solid fa-chevron-right fa-2xs mp-text-muted"></i>
                  Watch History
                </Link>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={3} sm={6}>
            <h6 className="mp-footer-heading">Features</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small mp-text-secondary">
              <li>YouTube Embeds</li>
              <li>Drag &amp; Drop Sorting</li>
              <li>Custom Categories</li>
              <li>Playback History</li>
            </ul>
          </Col>

          <Col lg={4} md={12}>
            <h6 className="mp-footer-heading">Stay Connected</h6>
            <p className="mp-text-secondary small mb-3">
              Have feedback or ideas for new features? Drop your email below.
            </p>
            <form onSubmit={handleSubscribe} className="d-flex gap-2 mb-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address"
                className="mp-input"
              />
              <button
                type="submit"
                className="mp-btn-primary px-3 flex-shrink-0"
                aria-label="Send email"
              >
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </form>
            <div className="d-flex gap-2">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="mp-social-btn" aria-label="GitHub">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="mp-social-btn" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="mp-social-btn" aria-label="Twitter / X">
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="mp-social-btn" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
            </div>
          </Col>
        </Row>

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 pt-3 small mp-text-muted">
          <span>&copy; {new Date().getFullYear()} Media Player. Built with React &amp; Vite.</span>
          <span>Designed for effortless streaming &amp; organization.</span>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
