import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://omoyelejd.co.uk'),
  title: 'Daramola Joseph Omoyele | Economist & Business Intelligence Analyst',
  description: 'Economist, business intelligence analyst and founder of Jomovate Digital Labs. Research on tax, digital governance and development economics, plus books.',
  openGraph: {
    title: 'Research & Publications | Daramola Joseph Omoyele',
    description: 'Academic repository and research portfolio focused on Digital Governance, Tax Policy, and Political Economy.',
    url: 'https://omoyelejd.co.uk',
    siteName: 'Daramola Joseph Omoyele Publications',
    images: [
      {
        url: '/new-logo.png',
        width: 800,
        height: 800,
        alt: 'DJO Logo',
      },
    ],
    type: 'website',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary',
    title: 'Research & Publications | Daramola Joseph Omoyele',
    description: 'Research on tax administration, digital governance and development economics.',
    images: ['/new-logo.png'],
  },
  icons: {
    icon: '/djo-logo.png',
  },
  keywords: [
    'Daramola Joseph Omoyele',
    'DJO',
    'Economist',
    'Data Analyst',
    'Business Intelligence',
    'Policy Researcher',
    'Jomovate Digital Labs',
    'Tax Policy',
    'Digital Governance',
    'Development Economics',
  ],
  authors: [{ name: 'Daramola Joseph Omoyele', url: 'https://omoyelejd.co.uk' }],
  creator: 'Daramola Joseph Omoyele',
  publisher: 'Daramola Joseph Omoyele',
  alternates: {
    canonical: 'https://omoyelejd.co.uk',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://omoyelejd.co.uk/#person',
      name: 'Daramola Joseph Omoyele',
      alternateName: 'DJO',
      url: 'https://omoyelejd.co.uk',
      image: 'https://omoyelejd.co.uk/new-logo.png',
      jobTitle: [
        'Economist',
        'Data & Business Intelligence Analyst',
        'Founder & Product Business Analyst',
      ],
      worksFor: [
        { '@type': 'Organization', name: 'Jomovate Digital Labs', url: 'https://jomovate.com' },
        { '@type': 'Organization', name: 'Univelcity Computing' },
      ],
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'University of Essex' },
        { '@type': 'CollegeOrUniversity', name: 'University of Ilorin' },
      ],
      sameAs: [
        'https://daramolajo.co.uk',
        'https://orcid.org/0009-0006-0347-0499',
        'https://scholar.google.co.uk/citations?user=gw0w3s4AAAAJ&hl=en',
        'https://www.linkedin.com/in/joseph-omoyele-bbb006244/',
        'https://github.com/dju78',
        'https://www.amazon.com/author/daramola_omoyele',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://omoyelejd.co.uk/#website',
      url: 'https://omoyelejd.co.uk',
      name: 'Daramola Joseph Omoyele | Research & Publications',
      description:
        'Academic repository and research portfolio focused on Digital Governance, Tax Policy, and Political Economy.',
      publisher: { '@id': 'https://omoyelejd.co.uk/#person' },
      inLanguage: 'en-GB',
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB">
      <head>
        <script src="https://identity.netlify.com/v1/netlify-identity-widget.js" async></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <header>
          <div className="container nav-content">
            <a href="/" className="logo" aria-label="Daramola Joseph Omoyele — Home">
              <img src="/new-logo.png" alt="Daramola Joseph Omoyele (DJO) logo" className="logo-img" />
            </a>
            <nav className="site-nav">
              <a href="/" style={{ fontSize: '0.95rem', fontWeight: '500' }}>Home</a>
              <a href="/about" style={{ fontSize: '0.95rem', fontWeight: '500' }}>About</a>
              <a href="/publications" style={{ fontSize: '0.95rem', fontWeight: '500' }}>Publications</a>
              <a href="https://daramolajo.co.uk" target="_blank" className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Portfolio</a>
            </nav>
          </div>
        </header>
        <main>
          {children}
        </main>
        <footer style={{ background: 'white', padding: '3rem 0', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
          <div className="container">
            <p style={{ marginBottom: '1rem' }}><a className="btn-outline" href="https://www.amazon.com/author/daramola_omoyele" target="_blank" rel="noopener noreferrer">View all books on Amazon</a></p>
            <p className="text-muted">© 2026 Daramola Joseph Omoyele. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
