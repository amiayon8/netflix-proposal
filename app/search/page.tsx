"use client";

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Layout from '../../components/Layout';
import Cards from '../../components/List/Cards';
import { mockMovies } from '../../utils/mockData';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const profile = searchParams.get('profile') || '1_month';

  // Filter movies
  const filteredMovies = mockMovies.filter(movie => 
    movie.title.toLowerCase().includes(query.toLowerCase()) ||
    movie.overview.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Layout profileImage={profile}>
      <div className="pt-28 px-12 min-h-[80vh] pb-16">
        <h2 className="text-xl font-semibold mb-6 text-neutral-400">
          {query ? `Search results for "${query}"` : 'Search titles, genres, or actors'}
        </h2>
        
        {filteredMovies.length > 0 ? (
          <div className="flex flex-row flex-wrap gap-x-4 gap-y-16 justify-start pl-6">
            {filteredMovies.map(movie => (
              <Cards key={movie.id} defaultCard={false} item={movie} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center pt-20 text-center gap-2">
            <p className="text-lg font-medium text-neutral-400">Your search for "{query}" did not have any matches.</p>
            <p className="text-sm text-neutral-500 max-w-md">Suggestions: try looking for popular titles like "Jab We Met", "DDLJ", or "Yeh Jawaani".</p>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default function Search() {
  return (
    <Suspense fallback={<div className="bg-black min-h-screen text-white flex items-center justify-center">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
