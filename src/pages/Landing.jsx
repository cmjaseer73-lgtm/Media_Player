import { Col, Container, Ratio, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import heroMedia from '../assets/Land.webp'

const FEATURES = [
  {
    icon: 'fa-solid fa-clapperboard',
    tone: 'violet',
    title: 'Manage Videos Effortlessly',
    description:
      'Add any YouTube video with a single link. Watch in a distraction-free modal player, search your collection instantly, or clean up old items anytime.',
  },
  {
    icon: 'fa-solid fa-layer-group',
    tone: 'cyan',
    title: 'Categorize With Drag & Drop',
    description:
      'Group movies, music, podcasts, or tutorials into custom playlists. Simply drag video cards between your library and categories to stay organized.',
  },
  {
    icon: 'fa-solid fa-clock-rotate-left',
    tone: 'emerald',
    title: 'Automatic Watch History',
    description:
      'Every video you play is logged with its exact timestamp. Filter past watches, replay favorites right from your history, or remove entries in one click.',
  },
]

const HIGHLIGHTS = [
  {
    num: '01',
    title: 'Play Everything in HD',
    description:
      'Supports standard YouTube watch links, short links, shorts, and embed URLs inside a crisp responsive 16:9 theater modal.',
  },
  {
    num: '02',
    title: 'Instant Library Organization',
    description:
      'Keep your workspace tidy with smart categories, visual drag-and-drop drop zones, and instant search across your videos.',
  },
  {
    num: '03',
    title: 'Track & Replay Seamlessly',
    description:
      'Never lose track of a great video. Your watch history keeps timestamps ready so you can jump back into any stream instantly.',
  },
]

function Landing() {
  return (
    <>
      {/* Hero Section */}
      <section className="mp-hero">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <div className="mp-eyebrow mb-4">
                <span className="mp-eyebrow-dot" aria-hidden="true"></span>
                <span>Your Personal Streaming Workspace</span>
              </div>

              <h1 className="mp-hero-title">
                Stream, organize &amp; enjoy{' '}
                <span className="mp-gradient-text">every video</span> in one place.
              </h1>

              <p className="mp-hero-subtitle mb-4">
                Media Player brings your favorite music videos, talks, and movies
                into a clean, modern library — with effortless drag-and-drop
                categories and automatic watch history tracking.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Link to="/home" className="mp-btn-primary px-4 py-2">
                  <span>Open Library</span>
                  <i className="fa-solid fa-arrow-right fa-sm"></i>
                </Link>
                <Link to="/history" className="mp-btn-secondary px-4 py-2">
                  <i className="fa-solid fa-clock-rotate-left fa-sm"></i>
                  <span>Watch History</span>
                </Link>
              </div>

              <div className="mp-hero-metrics">
                <div>
                  <div className="mp-metric-value">Instant</div>
                  <div className="mp-metric-label">YouTube URL parsing</div>
                </div>
                <div>
                  <div className="mp-metric-value">Drag &amp; Drop</div>
                  <div className="mp-metric-label">Playlist organization</div>
                </div>
                <div>
                  <div className="mp-metric-value">Auto-Logged</div>
                  <div className="mp-metric-label">Watch history timeline</div>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="mp-hero-visual">
                <div className="mp-hero-glow" aria-hidden="true"></div>

                <div className="mp-hero-floating-badge top-left">
                  <span className="mp-feature-icon cyan mb-0" style={{ width: 34, height: 34, fontSize: '0.9rem', borderRadius: 10 }}>
                    <i className="fa-solid fa-layer-group"></i>
                  </span>
                  <div>
                    <div className="fw-semibold text-white">Custom Playlists</div>
                    <div className="mp-text-muted" style={{ fontSize: '0.73rem' }}>Drag cards to organize</div>
                  </div>
                </div>

                <div className="mp-hero-frame">
                  <div className="mp-hero-frame-img-wrap">
                    <img src={heroMedia} alt="Retro neon cassette audio visual" />
                  </div>
                  <div className="mp-hero-frame-bar">
                    <div className="d-flex align-items-center gap-2 min-w-0">
                      <span className="mp-eyebrow-dot" aria-hidden="true"></span>
                      <span className="small fw-semibold text-truncate">Ready to stream your library</span>
                    </div>
                    <Link
                      to="/home"
                      className="mp-btn-icon accent"
                      aria-label="Go to library"
                      title="Open Library"
                    >
                      <i className="fa-solid fa-circle-play fa-lg"></i>
                    </Link>
                  </div>
                </div>

                <div className="mp-hero-floating-badge bottom-right">
                  <span className="mp-feature-icon emerald mb-0" style={{ width: 34, height: 34, fontSize: '0.9rem', borderRadius: 10 }}>
                    <i className="fa-solid fa-check"></i>
                  </span>
                  <div>
                    <div className="fw-semibold text-white">History Synced</div>
                    <div className="mp-text-muted" style={{ fontSize: '0.73rem' }}>Saved with timestamps</div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="mp-section">
        <Container>
          <div className="text-center mb-5">
            <div className="mp-eyebrow mb-3">Core Features</div>
            <h2 className="mp-section-title">Everything you need for smooth media management</h2>
            <p className="mp-section-subtitle mx-auto">
              Simple tools designed to keep your videos accessible, beautifully
              organized, and ready to play on any screen size.
            </p>
          </div>

          <Row className="g-4">
            {FEATURES.map((feature) => (
              <Col md={4} key={feature.title}>
                <div className="mp-feature-card">
                  <div className={`mp-feature-icon ${feature.tone}`}>
                    <i className={feature.icon}></i>
                  </div>
                  <h3 className="h5 fw-bold mb-2">{feature.title}</h3>
                  <p className="mp-text-secondary small mb-0" style={{ lineHeight: 1.7 }}>
                    {feature.description}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Showcase Section */}
      <section className="mp-section">
        <Container>
          <div className="mp-showcase-box">
            <Row className="align-items-center g-4 g-lg-5">
              <Col lg={5}>
                <div className="mp-eyebrow mb-3">Featured Experience</div>
                <h2 className="mp-section-title mb-3">Built for fast, focused playback</h2>
                <div className="d-flex flex-column gap-2 mt-4">
                  {HIGHLIGHTS.map((item) => (
                    <div className="mp-step-item" key={item.num}>
                      <span className="mp-step-number">{item.num}</span>
                      <div>
                        <h4 className="h6 fw-bold mb-1">{item.title}</h4>
                        <p className="mp-text-secondary small mb-0" style={{ lineHeight: 1.6 }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Col>

              <Col lg={7}>
                <div className="mp-player-frame">
                  <div className="mp-player-frame-chrome">
                    <span className="mp-chrome-dot" style={{ background: '#ef4444' }}></span>
                    <span className="mp-chrome-dot" style={{ background: '#f59e0b' }}></span>
                    <span className="mp-chrome-dot" style={{ background: '#10b981' }}></span>
                    <span className="ms-2 small mp-text-muted text-truncate">
                      Featured Preview — Media Player Studio
                    </span>
                  </div>
                  <Ratio aspectRatio="16x9">
                    <iframe
                      src="https://www.youtube.com/embed/tOM-nWPcR4U?si=u8NVisVHgCC2UpWH"
                      title="Featured YouTube video preview"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    ></iframe>
                  </Ratio>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      {/* Bottom CTA */}
      <section className="mp-section pb-2">
        <Container>
          <div className="mp-cta-banner">
            <h2 className="mp-section-title mb-2">Ready to build your video library?</h2>
            <p className="mp-text-secondary mx-auto mb-4" style={{ maxWidth: 480 }}>
              Add your first YouTube video in seconds, organize it into categories,
              and enjoy a clean, responsive viewing experience.
            </p>
            <Link to="/home" className="mp-btn-primary px-4 py-2">
              <i className="fa-solid fa-plus fa-sm"></i>
              <span>Start Adding Videos</span>
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}

export default Landing
