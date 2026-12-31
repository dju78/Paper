import { getAllPublications } from '../../lib/publications';
import ArchiveHub from '../../components/ArchiveHub';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Articles and Essays | Daramola Joseph Omoyele',
  description: 'Policy briefs, media articles and essays by Daramola Joseph Omoyele.',
  alternates: { canonical: 'https://omoyelejd.co.uk/articles' },
  // Nothing is published here yet, so keep the empty page out of search results.
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Articles and Essays | Daramola Joseph Omoyele',
    description: 'Policy briefs, media articles and essays by Daramola Joseph Omoyele.',
    url: 'https://omoyelejd.co.uk/articles',
    type: 'website',
    images: ['/new-logo.png'],
  },
};

export default async function ArticlesPage() {
  const publications = await getAllPublications();
  
  return (
    <div className="container" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
      <div style={{ marginBottom: '4rem' }}>
        <h1 className="display-large" style={{ marginBottom: '1.5rem' }}>Articles & Essays</h1>
        <p className="lead text-muted" style={{ maxWidth: '800px' }}>
          Reflections and commentary on public policy, governance, and development economics. 
          This section features policy briefs, media articles, and academic essays.
        </p>
      </div>
      
      <ArchiveHub 
        initialPublications={publications} 
        allowedTypes={['Articles & Essays']} 
        defaultType="All Types" 
      />
    </div>
  );
}
