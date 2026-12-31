import type { Metadata } from 'next';
import { getAllPublications } from '../../lib/publications';
import PublicationsChart from '../../components/PublicationsChart';
import scholarMetrics from '../../data/scholar_metrics.json';

export const metadata: Metadata = {
  title: 'About | Daramola Joseph Omoyele',
  description: 'Economist, business intelligence analyst and founder of Jomovate Digital Labs, researching tax administration, digital governance and development economics.',
  alternates: { canonical: 'https://omoyelejd.co.uk/about' },
  openGraph: {
    title: 'About Daramola Joseph Omoyele',
    description: 'Economist, data and business intelligence analyst, policy researcher and founder of Jomovate Digital Labs.',
    url: 'https://omoyelejd.co.uk/about',
    type: 'profile',
    images: ['/new-logo.png'],
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Daramola Joseph Omoyele',
  url: 'https://omoyelejd.co.uk',
  sameAs: [
    'https://daramolajo.co.uk',
    'https://orcid.org/0009-0006-0347-0499',
    'https://scholar.google.co.uk/citations?user=gw0w3s4AAAAJ&hl=en',
    'https://www.linkedin.com/in/joseph-omoyele-bbb006244/',
    'https://github.com/dju78',
  ],
  jobTitle: ['Economist', 'Data & Business Intelligence Analyst', 'Founder & Product Business Analyst'],
  worksFor: [
    { '@type': 'Organization', name: 'Jomovate Digital Labs', url: 'https://jomovate.com' },
    { '@type': 'Organization', name: 'Univelcity Computing' },
  ],
  email: 'mailto:dju78@omoyelejd.co.uk',
  knowsAbout: [
    'Business Intelligence',
    'Data Analytics',
    'Power BI',
    'Digital Governance',
    'Tax Administration and Compliance',
    'Applied Econometrics',
    'Public Policy',
    'Development Economics',
    'Nigeria Governance Studies',
  ],
};

export default async function AboutPage() {
  const publications = await getAllPublications();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="container" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>Daramola Joseph Omoyele</h1>
          <p style={{ color: 'var(--accent)', fontWeight: '600', fontSize: '1.1rem', marginBottom: '3rem' }}>
            Economist · Data &amp; Business Intelligence Analyst · Policy Researcher<br />Founder, Jomovate Digital Labs
          </p>

          <section style={{ marginBottom: '4rem' }}>
            <p className="lead" style={{ marginBottom: '1.5rem' }}>
              Daramola Joseph Omoyele is an economist, data and business intelligence analyst, and policy researcher. He is the Founder and Product Business Analyst of <a href="https://jomovate.com" style={{ textDecoration: 'underline' }}>Jomovate Digital Labs</a>, where he designs dashboards, reporting systems and business applications that help organisations make better decisions. He holds an MSc in Economics with Data Analytics from the University of Essex and a BSc in Economics from the University of Ilorin, and is a member of a professional accountancy body in Nigeria.
            </p>
            <p style={{ marginBottom: '1.5rem', lineHeight: '1.9' }}>
              He also works with Univelcity Computing in the United Kingdom as a Data and Finance Analyst, contributing to statistical analysis, dashboard development, reporting and data quality. Across both roles he uses SQL, Power BI, R, Python and Excel to turn data into clear insight for decision makers.
            </p>
            <p style={{ marginBottom: '1.5rem', lineHeight: '1.9' }}>
              Before this, he worked in the public service in Nigeria on financial analysis, performance reporting and administrative data improvement. These roles strengthened his interest in institutional performance, compliance systems and public accountability.
            </p>
            <p style={{ lineHeight: '1.9' }}>
              His research covers tax administration, digital governance, development economics and applied econometrics, with a focus on how administrative systems shape economic behaviour and policy results. He also writes practical books on business intelligence, Power BI and the use of AI in data analysis.
            </p>
          </section>

          <section style={{ marginBottom: '4rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)', fontSize: '1.6rem' }}>Research Metrics</h2>
            { (scholarMetrics.citations > 0 || scholarMetrics.h_index > 0 || scholarMetrics.i10_index > 0) ? (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem', marginBottom: '1rem' }}>
                  {[
                    { label: 'Citations', value: scholarMetrics.citations, desc: 'Total citations on Google Scholar' },
                    { label: 'h-index', value: scholarMetrics.h_index, desc: 'Maximum value of h such that the author has published h papers that each have at least h citations' },
                    { label: 'i10-index', value: scholarMetrics.i10_index, desc: 'Number of publications with at least 10 citations' },
                  ].map((stat) => (
                    <div 
                      key={stat.label} 
                      title={stat.desc}
                      style={{ padding: '1.5rem', background: 'white', border: '1px solid var(--border)', borderRadius: '8px', textAlign: 'center' }}
                    >
                      <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--primary)', lineHeight: '1' }}>{stat.value}</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Source: <a href="https://scholar.google.co.uk/citations?user=gw0w3s4AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Google Scholar</a>
                  <span style={{ marginLeft: '1rem' }}>Last updated: {scholarMetrics.last_updated}</span>
                </div>
              </>
            ) : (
              <p style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>Metrics temporarily unavailable</p>
            )}
          </section>

          <section style={{ marginBottom: '4rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)', fontSize: '1.6rem' }}>Research &amp; Professional Interests</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
              {[
                { title: 'Business Intelligence & Analytics', body: 'Power BI dashboards, performance reporting, data quality, and the responsible use of AI in analysis.' },
                { title: 'Digital Governance', body: 'Interoperability of identity systems, digital tax administration, and the UK Making Tax Digital regime.' },
                { title: 'Political Economy', body: 'State capacity in emerging economies, electoral participation, and the institutional role of religion.' },
                { title: 'Applied Econometrics', body: 'NARDL frameworks, wavelet coherence analysis, panel ARDL, and macroeconomic dynamics.' },
                { title: 'Climate & Fiscal Policy', body: 'Carbon taxation, net-zero policy architecture, and fiscal coverage gaps in UK climate frameworks.' },
                { title: 'Tax Administration', body: 'Compliance behaviour, HMRC risk selection, and tax administration reform in emerging economies.' },
                { title: 'Development Economics', body: 'FDI-growth nexus, capital flight consequences, and insecurity effects on economic growth in Nigeria.' },
              ].map(item => (
                <div key={item.title} style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '8px', background: 'white' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.5rem' }}>{item.title}</h3>
                  <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginBottom: '4rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)', fontSize: '1.6rem' }}>Research Output at a Glance</h2>
            <PublicationsChart publications={publications} />
          </section>

          <section style={{ marginBottom: '4rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)', fontSize: '1.6rem' }}>All Publications</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {publications.map(pub => (
                <li key={pub.slug} style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: '600', fontSize: '1.05rem', marginBottom: '0.25rem' }}>{pub.title}</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{pub.type} • {pub.year} {pub.journal ? `• ${pub.journal}` : ''}</div>
                  <a href={`/${pub.slug}`} aria-label={`Read publication: ${pub.title}`} style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: '500', textDecoration: 'underline' }}>Read Publication →</a>
                </li>
              ))}
            </ul>
          </section>

          <section style={{ background: '#F8FAFC', padding: '3rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.4rem' }}>Contact &amp; Connectivity</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { label: 'Email', value: 'dju78@omoyelejd.co.uk', href: 'mailto:dju78@omoyelejd.co.uk', isButton: true },
                { label: 'Portfolio', value: 'daramolajo.co.uk', href: 'https://daramolajo.co.uk' },
                { label: 'ORCID', value: '0009-0006-0347-0499', href: 'https://orcid.org/0009-0006-0347-0499' },
                { label: 'Google Scholar', value: 'D.J. Omoyele', href: 'https://scholar.google.co.uk/citations?user=gw0w3s4AAAAJ&hl=en' },
                { label: 'LinkedIn', value: 'joseph-omoyele', href: 'https://www.linkedin.com/in/joseph-omoyele-bbb006244/' },
                { label: 'Location', value: 'Colchester, Essex, United Kingdom', href: null },
              ].map(({ label, value, href, isButton }) => (
                <div key={label} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ width: '100px', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{label}</span>
                  {href ? (
                    <a 
                      href={href} 
                      target={href.startsWith('http') ? '_blank' : undefined} 
                      rel="noopener noreferrer" 
                      style={isButton ? {} : { color: 'var(--primary)', fontWeight: '500', textDecoration: 'underline' }}
                      className={isButton ? 'btn btn-outline' : ''}
                    >
                      {value}
                    </a>
                  ) : (
                    <span style={{ fontWeight: '500' }}>{value}</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
