import { NextRequest, NextResponse } from 'next/server';
import { trendingNow, top10 } from '../../../utils/mockData';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  const data = type === 'tv' ? top10 : trendingNow;

  return NextResponse.json({ type: 'Success', data });
}
