import { NextRequest, NextResponse } from 'next/server';
import { mockMovies } from '../../../utils/mockData';

export async function GET(request: NextRequest) {
  return NextResponse.json({ type: 'Success', data: mockMovies });
}
