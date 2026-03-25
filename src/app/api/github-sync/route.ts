import { NextResponse } from 'next/server';
import { syncAll, syncGitHubProfile, syncGitHubRepos, getProfileFromDB, getReposFromDB } from '@/lib/github-sync';

// POST /api/github-sync — trigger sync from GitHub API → DB
export async function POST() {
  try {
    const result = await syncAll();
    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error('GitHub sync failed:', error);
    return NextResponse.json(
      { error: 'Failed to sync GitHub data' },
      { status: 500 }
    );
  }
}

// GET /api/github-sync?type=profile|repos|pinned — read from DB
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'profile';

  try {
    switch (type) {
      case 'profile': {
        const profile = await getProfileFromDB();
        if (!profile) {
          // Auto-sync if no data in DB yet
          await syncGitHubProfile();
          const fresh = await getProfileFromDB();
          return NextResponse.json(fresh);
        }
        return NextResponse.json(profile);
      }
      case 'repos': {
        const repos = await getReposFromDB({ orderBy: 'stars' });
        if (repos.length === 0) {
          await syncGitHubRepos();
          const fresh = await getReposFromDB({ orderBy: 'stars' });
          return NextResponse.json(fresh);
        }
        return NextResponse.json(repos);
      }
      case 'pinned': {
        const pinned = await getReposFromDB({ pinnedOnly: true });
        if (pinned.length === 0) {
          await syncGitHubRepos();
          const fresh = await getReposFromDB({ pinnedOnly: true });
          return NextResponse.json(fresh);
        }
        return NextResponse.json(pinned);
      }
      default:
        return NextResponse.json({ error: 'Invalid type. Use: profile, repos, pinned' }, { status: 400 });
    }
  } catch (error) {
    console.error('GitHub sync GET failed:', error);
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}
