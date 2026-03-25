import { NextResponse } from 'next/server';
import { getUserProfile, getUserRepos, getContributions, getPinnedRepos, getLanguageStats } from '@/lib/github';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'profile';

  try {
    switch (type) {
      case 'profile': {
        const profile = await getUserProfile();
        return NextResponse.json(profile);
      }
      case 'repos': {
        const repos = await getUserRepos();
        return NextResponse.json(repos);
      }
      case 'contributions': {
        const contributions = await getContributions();
        return NextResponse.json(contributions);
      }
      case 'pinned': {
        const pinned = await getPinnedRepos();
        return NextResponse.json(pinned);
      }
      case 'languages': {
        const languages = await getLanguageStats();
        return NextResponse.json(languages);
      }
      default:
        return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}
