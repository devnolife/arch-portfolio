import { NextResponse } from 'next/server';
import { getCodingStats, getTodayStats, getAllTimeSinceToday } from '@/lib/wakatime';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'stats';

  try {
    switch (type) {
      case 'stats':
        const stats = await getCodingStats();
        return NextResponse.json(stats);
      case 'today':
        const today = await getTodayStats();
        return NextResponse.json(today);
      case 'alltime':
        const alltime = await getAllTimeSinceToday();
        return NextResponse.json(alltime);
      default:
        return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}
