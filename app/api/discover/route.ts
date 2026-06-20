import { NextRequest, NextResponse } from 'next/server';
import { 
  mockMovies, 
  horrorMovies, 
  onlyOnNetflix, 
  comedies, 
  action, 
  scifi, 
  mystery, 
  animation, 
  drama 
} from '../../../utils/mockData';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const genre = searchParams.get('genre');

  let data = mockMovies;

  if (genre === '27') {
    data = horrorMovies;
  } else if (genre === '35') {
    data = comedies;
  } else if (genre === '28') {
    data = action;
  } else if (genre === '10765') {
    data = scifi;
  } else if (genre === '9648') {
    data = mystery;
  } else if (genre === '16') {
    data = animation;
  } else if (genre === '18') {
    data = drama;
  } else if (type === 'tv' && !genre) {
    data = onlyOnNetflix;
  }

  return NextResponse.json({ type: 'Success', data });
}
