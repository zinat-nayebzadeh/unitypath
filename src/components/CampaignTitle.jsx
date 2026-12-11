// CampaignTitle.jsx - the top of a campaign page:
// category tag + "Verified Organizer", the campaign name, and who started it.
// Props:
//   category  - e.g. "Emergency Relief"
//   title     - the campaign name
//   organizer - who started the campaign
//   date      - when it started
import flashIcon from '../assets/flash.svg'
import shieldIcon from '../assets/shield-check-small.svg'
import dotIcon from '../assets/dot.svg'
import './CampaignTitle.css'

function CampaignTitle({ category, title, organizer, date }) {
  return (
    <section className="campaign-title">
      {/* Row 1: the category tag and the verified badge */}
      <div className="campaign-title-badges">
        <span className="campaign-title-tag">
          <img src={flashIcon} alt="" />
          {category}
        </span>
        <span className="campaign-title-verified">
          <img src={shieldIcon} alt="" />
          Verified Organizer
        </span>
      </div>

      {/* The campaign name. h1 = the main heading of the page. */}
      <h1 className="campaign-title-heading">{title}</h1>

      {/* Organizer and date, with a small dot between them */}
      <p className="campaign-title-meta">
        <span>By {organizer}</span>
        <img src={dotIcon} alt="" />
        <span>{date}</span>
      </p>
    </section>
  )
}

export default CampaignTitle
