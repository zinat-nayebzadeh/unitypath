// Dropdown.jsx - a white box with an optional title and a list of links.
// Props:
//   title - grey heading at the top (optional)
//   items - list of { label, description }
//   size  - 'small', 'wide' or 'account' (sets the width and columns)
import './Dropdown.css'

function Dropdown({ title, items, size }) {
  return (
    <div className={`dropdown dropdown--${size}`}>
      {/* "title &&" means: only show the title if one was given */}
      {title && <p className="dropdown-title">{title}</p>}

      <ul className="dropdown-list">
        {items.map((item) => (
          <li key={item.label}>
            {/* "#" is a placeholder until these pages exist */}
            <a href="#" className="dropdown-link">
              <span className="dropdown-link-label">{item.label}</span>
              <span className="dropdown-link-description">{item.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Dropdown
