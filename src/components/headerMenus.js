// The content of each header dropdown.
// Keeping the text here means Header.jsx stays short and easy to read.

export const navMenus = [
  {
    label: 'Donate',
    title: 'Support a Cause That Matters',
    size: 'small',
    items: [
      { label: 'Emergency', description: '0% fee. Every cent reaches those in need.' },
      { label: 'Education', description: '15% admin fee applies.' },
      { label: 'Environment', description: '15% admin fee applies.' },
      { label: 'Animals', description: '15% admin fee applies.' },
    ],
  },
  {
    label: 'Fundraise',
    title: 'Start a Fundraiser with Tips & Resources',
    size: 'wide',
    items: [
      { label: 'Getting Started', description: 'Everything you need to start your first campaign.' },
      { label: 'Categories', description: 'See what you can fundraise for.' },
      { label: 'Blog & Tips', description: 'Advice to help your campaign succeed.' },
      { label: 'Manage Your Campaigns', description: 'Track donations, payouts, and performance.' },
    ],
  },
  {
    label: 'About',
    title: 'Get to Know Us',
    size: 'wide',
    items: [
      { label: 'About Us', description: 'Who we are and what we stand for.' },
      { label: 'How It Works', description: 'Donating and fundraising made simple.' },
      { label: 'Donation Guarantee', description: 'Our commitment to verified campaigns.' },
      { label: 'Eligible Countries', description: 'See where UnityPath operates.' },
      { label: 'Help Centre (FAQ)', description: 'Answers to common questions.' },
      { label: 'Newsroom', description: 'Latest news and updates.' },
      { label: 'Careers', description: 'Come work with us.' },
    ],
  },
]

// The menu under the account (person) icon. It has no title.
export const accountMenu = [
  { label: 'Your Supports', description: 'View your donation history and impact.' },
  { label: 'Manage Your Campaigns', description: 'Track, edit, and share your campaigns.' },
  { label: 'Profile', description: 'Update your personal information.' },
  { label: 'Account Settings', description: 'Security, privacy, and preferences.' },
  { label: 'Sign Out', description: 'Log out of your account.' },
]
