import { useState } from 'react'
import { Container, Navbar } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'

function Header() {
  const [expanded, setExpanded] = useState(false)

  const closeMenu = () => setExpanded(false)

  return (
    <Navbar
      expand="lg"
      expanded={expanded}
      onToggle={setExpanded}
      className="mp-navbar"
    >
      <Container>
        <Link to="/" className="mp-brand" onClick={closeMenu}>
          <span className="mp-brand-icon" aria-hidden="true">
            <i className="fa-solid fa-play"></i>
          </span>
          <span>
            Media<span className="mp-gradient-text">Player</span>
          </span>
        </Link>

        <Navbar.Toggle
          aria-controls="mp-main-nav"
          className="mp-navbar-toggler"
        >
          <i className={`fa-solid ${expanded ? 'fa-xmark' : 'fa-bars'}`}></i>
        </Navbar.Toggle>

        <Navbar.Collapse id="mp-main-nav" className="justify-content-lg-end">
          <div className="mp-nav-pills">
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) =>
                `mp-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <i className="fa-solid fa-compass fa-sm"></i>
              <span>Overview</span>
            </NavLink>
            <NavLink
              to="/home"
              onClick={closeMenu}
              className={({ isActive }) =>
                `mp-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <i className="fa-solid fa-film fa-sm"></i>
              <span>Library</span>
            </NavLink>
            <NavLink
              to="/history"
              onClick={closeMenu}
              className={({ isActive }) =>
                `mp-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <i className="fa-solid fa-clock-rotate-left fa-sm"></i>
              <span>History</span>
            </NavLink>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
