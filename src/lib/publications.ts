import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const publicationsDirectory = path.join(process.cwd(), 'content/publications');

export interface Publication {
  slug: string;
  title: string;
  authors?: string[];
  year: number;
  publication_date?: string;
  isbn?: string;
  pages?: number;
  type: string;
  topics: string[];
  cover_image?: string;
  doi?: string;
  journal?: string;
  volume?: string;
  issue?: string;
  pdf?: string;
  external_url?: string;
  youtube_url?: string;
  citation_bibtex?: string;
  citation_apa?: string;
  cited_by?: { title: string; journal?: string; year?: number | string; url?: string }[];
  abstract: string;
  contentHtml: string;
}

export async function getAllPublications(): Promise<Publication[]> {
  const fileNames = fs.readdirSync(publicationsDirectory);
  const allPostsData = await Promise.all(
    fileNames.map(async (fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(publicationsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      const matterResult = matter(fileContents);
      const processedContent = await remark()
        .use(html)
        .process(matterResult.content);
      const contentHtml = processedContent.toString();

      return {
        slug,
        contentHtml,
        ...matterResult.data,
      } as Publication;
    })
  );

  return allPostsData.sort((a, b) => b.year - a.year || (b.publication_date || `${b.year}-01-01`).localeCompare(a.publication_date || `${a.year}-01-01`));
}

export async function getPublicationData(slug: string): Promise<Publication> {
  const decodedSlug = decodeURIComponent(slug);
  const fullPath = path.join(publicationsDirectory, `${decodedSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  const matterResult = matter(fileContents);
  const processedContent = await remark()
    .use(html)
    .process(matterResult.content);
  const contentHtml = processedContent.toString();

  return {
    slug,
    contentHtml,
    ...matterResult.data,
  } as Publication;
}
