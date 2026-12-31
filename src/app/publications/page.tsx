import { getAllPublications } from '../../lib/publications';
import ArchiveHub from '../../components/ArchiveHub';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Publications: Journal Articles, Working Papers and Books | Daramola Joseph Omoyele',
  description: 'Journal articles, working papers and books by Daramola Joseph Omoyele on tax administration, digital governance, development economics and data analytics.',
  alternates: { canonical: 'https://omoyelejd.co.uk/publications' },
  openGraph: {
    title: 'Publications: Journal Articles, Working Papers and Books | Daramola Joseph Omoyele',
    description: 'Journal articles, working papers and books by Daramola Joseph Omoyele on tax administration, digital governance, development economics and data analytics.',
    url: 'https://omoyelejd.co.uk/publications',
    type: 'website',
    images: ['/new-logo.png'],
  },
};

export default async function PublicationsPage() {
  const publications = await getAllPublications();
  
  return (
    <div className="container" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
      <div style={{ marginBottom: '4rem' }}>
        <h1 className="display-large" style={{ marginBottom: '1.5rem' }}>Publications</h1>
        <p className="lead text-muted" style={{ maxWidth: '800px' }}>
          Explore research on tax administration, digital governance, and applied econometrics. 
          This archive includes peer-reviewed journal articles, working papers, and books.
        </p>
      </div>
      
      <ArchiveHub 
        initialPublications={publications} 
        allowedTypes={['Journal Articles', 'Working Papers / Preprints', 'Books / Handbooks']}
        defaultType="All Types"
      />
    </div>
  );
}
