import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';
import BrowseClient from './BrowseClient';

interface BrowserPageProps {
  params: Promise<{ image: string }>;
}

export default async function BrowserPage({ params }: BrowserPageProps) {
  const { image } = await params;

  // Verify file exists in public/assets/profiles/
  const filePath = path.join(process.cwd(), 'public', 'assets', 'profiles', `${image}.jpeg`);
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  return <BrowseClient image={image} />;
}
