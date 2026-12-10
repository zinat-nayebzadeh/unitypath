// Header.jsx - the site header shown at the top of every page.
import { useEffect, useRef, useState } from 'react'
import Dropdown from './Dropdown'
import { navMenus, accountMenu } from './headerMenus'
import logoIcon from '../assets/logo-icon.svg'
import chevronDown from '../assets/chevron-down.svg'
import userIcon from '../assets/user.svg'
import searchIcon from '../assets/search.svg'
import './Header.css'
// test comment
function Header() {
  // Which dropdown is open: 'Donate', 'Fundraise', 'About', 'Account' or null (none)
  const [openMenu, setOpenMenu] = useState(null)

  // A reference to the <header> element, so we can tell if a click was inside it
  const headerRef = useRef(null)

  // Click a menu: open it, or close it if it is already open
  function toggleMenu(name) {
    setOpenMenu(openMenu === name ? null : name)
  }

  // Close the open dropdown when the user clicks outside the header
  // or presses the Escape key.
  useEffect(() => {
    function handleClickOutside(event) {
      if (!headerRef.current.contains(event.target)) {
        setOpenMenu(null)
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpenMenu(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    // Clean up: remove the listeners when the Header is removed from the page
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <header className="header" ref={headerRef}>
      {/* Logo: links back to the home page */}
      <a href="/" className="header-logo">
        <img src={logoIcon} alt="" />
        <span>UnityPath</span>
      </a>

      {/* Main menu: .map() turns each menu into a button + its dropdown */}
      <nav className="header-nav">
        <ul className="header-nav-list">
          {navMenus.map((menu) => (
            <li key={menu.label} className="header-nav-menu">
              <button
                type="button"
                className="header-nav-item"
                aria-expanded={openMenu === menu.label}
                onClick={() => toggleMenu(menu.label)}
              >
                {menu.label}
                <img src={chevronDown} alt="" />
              </button>

              {/* Only show the dropdown for the menu that is open */}
              {openMenu === menu.label && (
                <Dropdown title={menu.title} items={menu.items} size={menu.size} />
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Icon buttons on the right. aria-label gives screen readers a name. */}
      <div className="header-actions">
        <div className="header-account">
          <button
            type="button"
            className="header-icon-button"
            aria-label="Account"
            aria-expanded={openMenu === 'Account'}
            onClick={() => toggleMenu('Account')}
          >
            <img src={userIcon} alt="" />
          </button>

          {openMenu === 'Account' && <Dropdown items={accountMenu} size="account" />}
        </div>

        <button type="button" className="header-icon-button" aria-label="Search">
          <img src={searchIcon} alt="" />
        </button>
      </div>
    </header>
  )
}

export default Header
