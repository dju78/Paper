import { getPublicationData, getAllPublications, Publication } from '../../lib/publications';
import CitationSection from '../../components/CitationSection';
import type { Metadata } from 'next';

const BASE_URL = 'https://omoyelejd.co.uk';

export async function generateStaticParams() {
  const publications = await getAllPublications();
  return publications.map((pub) => ({ slug: pub.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const pub = await getPublicationData(slug);
  const description = pub.abstract
    ? shorten(pub.abstract, 155)
    : `Read ${pub.title} by Daramola Joseph Omoyele.`;

  return {
    title: `${pub.title} | Daramola Joseph Omoyele`,
    description,
    authors: authorsOf(pub).map((name) => ({ name })),
    alternates: { canonical: `${BASE_URL}/${slug}` },
    openGraph: {
      title: pub.title,
      description,
      url: `${BASE_URL}/${slug}`,
      type: 'article',
      ...(pub.publication_date ? { publishedTime: pub.publication_date } : {}),
      ...(pub.cover_image ? { images: [pub.cover_image.startsWith("http") ? pub.cover_image : `${BASE_URL}${pub.cover_image.startsWith("/") ? "" : "/"}${pub.cover_image}`] } : {}),
      authors: authorsOf(pub),
    },
    other: scholarTags(pub),
    twitter: {
      card: 'summary',
      title: pub.title,
      description,
    },
  };
}

const FOUNDER = 'Daramola Joseph Omoyele';
/** Everyone credited on the paper, in the published order. Defaults to the site owner. */
const authorsOf = (pub: Publication) => (pub.authors?.length ? pub.authors : [FOUNDER]);

/** Cut text at a word boundary for search descriptions. */
function shorten(text: string, max: number) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;:]$/, '')}…`;
}

/** Read "Journal (Vol. 14, Issue 1, pp. 33–44)" into its parts. */
function journalDetails(pub: Publication) {
  const m = pub.journal?.match(/^(.*?) \(Vol\. (\w+), Issue (\w+)(?:, (?:pp\. (\d+)[–-](\d+)|Article (\d+)))?\)$/);
  if (!m) return null;
  return { name: m[1], volume: m[2], issue: m[3], firstPage: m[4] || m[6], lastPage: m[5] };
}

/** Citation tags that Google Scholar reads. Journal details are given only when page or article numbers are recorded. */
function scholarTags(pub: Publication): Record<string, string | string[]> {
  if (pub.type.includes('Book')) return {};
  const journal = journalDetails(pub);
  if (pub.type === 'Journal Articles' && !journal?.firstPage) return {};
  return {
    citation_title: pub.title,
    citation_author: authorsOf(pub),
    citation_publication_date: (pub.publication_date || String(pub.year)).replace(/-/g, '/'),
    ...(journal
      ? {
          citation_journal_title: journal.name,
          citation_volume: journal.volume,
          citation_issue: journal.issue,
          citation_firstpage: journal.firstPage as string,
          ...(journal.lastPage ? { citation_lastpage: journal.lastPage } : {}),
        }
      : {}),
    ...(pub.doi ? { citation_doi: pub.doi } : {}),
    ...(pub.pdf ? { citation_pdf_url: `${BASE_URL}${pub.pdf}` } : {}),
  };
}

function getYouTubeId(url: string) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

function ArticleJsonLd({ pub }: { pub: Publication }) {
  const isBook = pub.type === 'Book' || pub.type === 'Books / Handbooks';
  const pageUrl = `${BASE_URL}/${pub.slug}`;
  // Give the year alone when the exact day is not known.
  const datePublished = pub.publication_date || String(pub.year);

  // Article rich results need an absolute image URL; fall back to the site logo.
  const imageUrl = pub.cover_image
    ? pub.cover_image.startsWith('http')
      ? pub.cover_image
      : `${BASE_URL}${pub.cover_image.startsWith('/') ? '' : '/'}${pub.cover_image}`
    : `${BASE_URL}/new-logo.png`;

  const schema = {
    '@context': 'https://schema.org',
    // Use the generic, rich-results-eligible "Article" type (Google does not
    // render ScholarlyArticle/Book as an Article rich result); keep the
    // scholarly type alongside it for academic semantics.
    '@type': isBook ? 'Book' : ['Article', 'ScholarlyArticle'],
    headline: pub.title.slice(0, 110),
    name: pub.title,
    abstract: pub.abstract,
    description: pub.abstract
      ? shorten(pub.abstract, 250)
      : undefined,
    image: [imageUrl],
    author: authorsOf(pub).map((name) => (name === FOUNDER ? {
      '@type': 'Person',
      '@id': `${BASE_URL}/#person`,
      name: 'Daramola Joseph Omoyele',
      url: BASE_URL,
      sameAs: [
        'https://daramolajo.co.uk',
        'https://orcid.org/0009-0006-0347-0499',
        'https://github.com/dju78',
      ],
    } : { '@type': 'Person', name })),
    publisher: {
      '@type': 'Organization',
      name: journalDetails(pub)?.name || pub.journal || 'Daramola Joseph Omoyele',
    },
    datePublished,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    url: pageUrl,
    inLanguage: 'en',
    ...(isBook && pub.isbn ? { isbn: pub.isbn, bookFormat: 'https://schema.org/Paperback' } : {}),
    ...(isBook && pub.pages ? { numberOfPages: pub.pages } : {}),
    ...(isBook && pub.external_url ? { sameAs: pub.external_url } : {}),
    keywords: pub.topics?.join(', '),
    ...(pub.doi
      ? {
          identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: pub.doi },
          sameAs: `https://doi.org/${pub.doi}`,
        }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pub = await getPublicationData(slug);
  const allPublications = await getAllPublications();

  if (!pub) return <div className="container">Publication not found.</div>;

  // Related: same topics, exclude self, limit 3
  const related = allPublications
    .filter((p) => p.slug !== slug && p.topics?.some((t) => pub.topics?.includes(t)))
    .slice(0, 3);

  return (
    <>
      <ArticleJsonLd pub={pub} />
      <div className="container" style={{ maxWidth: '948px', paddingTop: '4rem', paddingBottom: '4rem' }}>
        <a href="/" style={{ display: 'inline-flex', alignItems: 'center', marginBottom: '2rem', color: 'var(--text-muted)', fontSize: '0.95rem', textDecoration: 'underline' }}>
          ← Back to Archive
        </a>

        <div style={{ marginBottom: '3rem' }}>
          {pub.cover_image && (
            <div style={{ marginBottom: '2rem' }}>
              <img 
                src={pub.cover_image} 
                alt={`Cover of ${pub.title}`} 
                style={{ maxWidth: '250px', height: 'auto', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} 
              />
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ color: 'var(--accent)', fontWeight: '600' }}>
              {pub.type} • {pub.year}
            </div>
            {pub.journal?.toLowerCase().includes('working draft') && (
              <span style={{ 
                padding: '0.3rem 0.75rem', 
                background: 'var(--accent-light)', 
                color: 'var(--accent)', 
                fontSize: '0.8rem', 
                fontWeight: 700, 
                borderRadius: '6px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Working Draft
              </span>
            )}
          </div>
          <h1 style={{ fontSize: 'clamp(1.6rem, 6vw, 2.5rem)', marginBottom: '1.5rem', lineHeight: '1.2', overflowWrap: 'anywhere' }}>{pub.title}</h1>

          {/* Author block — visible on page and indexed by search engines */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700', fontSize: '0.9rem', flexShrink: 0 }}>
                JD
              </div>
              <div>
                <div style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--text-main)' }}>
                  <a href="/about" style={{ color: 'inherit', textDecoration: 'underline' }}>Daramola Joseph Omoyele</a>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Economist &amp; Business Intelligence Analyst ·{' '}
                  <a href="https://orcid.org/0009-0006-0347-0499" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                    ORCID: 0009-0006-0347-0499
                  </a>
                </div>
              </div>
            </div>
            {pub.journal && (
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', borderLeft: '1px solid var(--border)', paddingLeft: '1.5rem' }}>
                <span style={{ fontWeight: '600' }}>Published in: </span>{pub.journal}
              </div>
            )}
          </div>

          {authorsOf(pub).length > 1 && (
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              <strong>Authors:</strong> {authorsOf(pub).join(', ')}
            </p>
          )}

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            {pub.doi && (
              <a href={`https://doi.org/${pub.doi}`} aria-label={`Open DOI for ${pub.title}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ fontSize: '0.9rem' }}>
                DOI: {pub.doi}
              </a>
            )}
            {pub.pdf && (
              <a href={pub.pdf} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: '0.9rem' }}>
                Download PDF
              </a>
            )}
            {pub.external_url && (
              <a href={pub.external_url} aria-label={`View resource: ${pub.title}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ fontSize: '0.9rem' }}>
                {pub.external_url.includes('zenodo') ? 'View on Zenodo' : 
                 pub.external_url.includes('amazon') ? 'Buy on Amazon' : 
                 'View Publication'}
              </a>
            )}
          </div>
        </div>

        <div className="pub-layout">
          <section>
            <h2 style={{ marginBottom: '1rem' }}>Abstract</h2>
            <div style={{ fontSize: '1.1rem', color: 'var(--text-main)', lineHeight: '1.8', marginBottom: '3rem' }}>
              {pub.abstract}
            </div>

            {pub.youtube_url && (
              <section style={{ marginBottom: '3rem' }}>
                <h2 style={{ marginBottom: '1.25rem' }}>Video Presentation</h2>
                <div style={{
                  position: 'relative',
                  paddingBottom: '56.25%', /* 16:9 Aspect Ratio */
                  height: 0,
                  overflow: 'hidden',
                  borderRadius: '12px',
                  boxShadow: 'var(--shadow)',
                  border: '1px solid var(--border)',
                  background: '#000',
                  marginBottom: '1rem'
                }}>
                  <iframe
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 0,
                    }}
                    src={`https://www.youtube.com/embed/${getYouTubeId(pub.youtube_url)}`}
                    title={`Video presentation for ${pub.title}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <a 
                  href={pub.youtube_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--accent)',
                    fontWeight: '600',
                    fontSize: '0.95rem',
                    textDecoration: 'underline'
                  }}
                >
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                  </svg>
                  Watch directly on YouTube
                </a>
              </section>
            )}

            {pub.contentHtml && pub.contentHtml.trim() && (
              <section style={{ marginBottom: '3rem', borderTop: '1px solid var(--border)', paddingTop: '2.5rem' }}>
                <h2 style={{ marginBottom: '1.25rem' }}>Detailed Overview &amp; Outline</h2>
                <div 
                  className="prose"
                  dangerouslySetInnerHTML={{ __html: pub.contentHtml }} 
                  style={{ fontSize: '1.1rem', color: 'var(--text-main)', lineHeight: '1.8' }}
                />
              </section>
            )}

            {pub.cited_by && pub.cited_by.length > 0 && (
              <section style={{ marginBottom: '3rem', borderTop: '1px solid var(--border)', paddingTop: '2.5rem' }}>
                <h2 style={{ marginBottom: '1.25rem' }}>Cited In</h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
                  {pub.cited_by.map((c, i) => (
                    <li key={i} style={{ padding: '1rem 1.25rem', background: '#F8FAFC', border: '1px solid var(--border)', borderLeft: '4px solid var(--accent)', borderRadius: '8px' }}>
                      <div style={{ fontWeight: 600, color: 'var(--primary)', lineHeight: 1.5 }}>
                        {c.url ? (
                          <a href={c.url} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>{c.title}</a>
                        ) : c.title}
                      </div>
                      {(c.journal || c.year) && (
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                          {c.journal && <em>{c.journal}</em>}{c.journal && c.year ? ', ' : ''}{c.year}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <h2 style={{ marginBottom: '1rem' }}>Keywords &amp; Topics</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '3rem' }}>
              {pub.topics?.map(topic => (
                <span key={topic} style={{ padding: '0.4rem 0.8rem', background: '#F1F5F9', borderRadius: '6px', fontSize: '0.85rem' }}>
                  {topic}
                </span>
              ))}
            </div>
          </section>

          <aside className="pub-aside">
            <CitationSection
              citation_apa={pub.citation_apa}
              citation_bibtex={pub.citation_bibtex}
              journal={pub.journal}
            />
          </aside>
        </div>

        {related.length > 0 && (
          <section style={{ marginTop: '4rem', borderTop: '1px solid var(--border)', paddingTop: '3rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Related Publications</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {related.map((r) => (
                <a
                  key={r.slug}
                  href={`/${r.slug}`}
                  style={{
                    display: 'block',
                    padding: '1.25rem',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    background: 'white',
                    transition: 'box-shadow 0.2s',
                  }}
                >
                  <div style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                    {r.type} • {r.year}
                  </div>
                  <div style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '0.95rem', lineHeight: '1.4' }}>
                    {r.title}
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
