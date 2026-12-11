// VerifiedBanner.jsx - a grey box that tells donors UnityPath checks every organizer.
// The text is the same on every campaign, so this component has no props.
import shieldIcon from '../assets/shield-check-large.svg'
import arrowIcon from '../assets/expand-left.svg'
import './VerifiedBanner.css'

function VerifiedBanner() {
  return (
    <section className="verified-banner">
      <img src={shieldIcon} alt="" />

      <p className="verified-banner-text">
        UnityPath verifies organizers to ensure genuine campaigns.
      </p>

      {/* "#" is a placeholder until the "how we verify" page exists */}
      <a href="#" className="verified-banner-link">
        Learn more
        <img src={arrowIcon} alt="" />
      </a>
    </section>
  )
}

export default VerifiedBanner
