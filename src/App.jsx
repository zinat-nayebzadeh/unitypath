import Header from './components/Header'
import CampaignTitle from './components/CampaignTitle'
import VerifiedBanner from './components/VerifiedBanner'
import './App.css'

function App() {
  return (
    <>
      <Header />

      {/* <main> holds the page content under the header */}
      <main className="campaign-page">
        <div className="campaign-content">
          {/* Sample text from the Figma design */}
          <CampaignTitle
            category="Emergency Relief"
            title="Rebuilding Aleppo Syria"
            organizer="Organizer"
            date="July 28 2025"
          />
          <VerifiedBanner />
        </div>
      </main>
    </>
  )
}

export default App
