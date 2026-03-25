import { prisma } from './prisma';
import { getUserProfile, getUserRepos, getPinnedRepos } from './github';

export async function syncGitHubProfile() {
  const profile = await getUserProfile();
  if (!profile) return null;

  const data = {
    login: profile.login,
    name: profile.name,
    avatarUrl: profile.avatar_url,
    bio: profile.bio,
    publicRepos: profile.public_repos ?? 0,
    followers: profile.followers ?? 0,
    following: profile.following ?? 0,
    htmlUrl: profile.html_url,
    location: profile.location,
    company: profile.company,
    blog: profile.blog,
    twitterUsername: profile.twitter_username,
    syncedAt: new Date(),
  };

  return prisma.gitHubProfile.upsert({
    where: { id: 'main' },
    update: data,
    create: { id: 'main', ...data },
  });
}

export async function syncGitHubRepos() {
  const [repos, pinned] = await Promise.all([
    getUserRepos(100),
    getPinnedRepos(),
  ]);

  if (!repos || repos.length === 0) return [];

  const pinnedNames = new Set(
    (pinned || []).map((p: { name: string }) => p.name)
  );

  const upserts = repos.map((repo: {
    id: number;
    name: string;
    full_name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    topics: string[];
    fork: boolean;
    pushed_at: string | null;
    created_at: string | null;
    updated_at: string | null;
  }) =>
    prisma.gitHubRepo.upsert({
      where: { id: String(repo.id) },
      update: {
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description,
        htmlUrl: repo.html_url,
        homepageUrl: repo.homepage,
        language: repo.language,
        stargazersCount: repo.stargazers_count ?? 0,
        forksCount: repo.forks_count ?? 0,
        topics: repo.topics ?? [],
        isForked: repo.fork ?? false,
        isPinned: pinnedNames.has(repo.name),
        pushedAt: repo.pushed_at ? new Date(repo.pushed_at) : null,
        createdAt: repo.created_at ? new Date(repo.created_at) : undefined,
        updatedAt: repo.updated_at ? new Date(repo.updated_at) : undefined,
        syncedAt: new Date(),
      },
      create: {
        id: String(repo.id),
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description,
        htmlUrl: repo.html_url,
        homepageUrl: repo.homepage,
        language: repo.language,
        stargazersCount: repo.stargazers_count ?? 0,
        forksCount: repo.forks_count ?? 0,
        topics: repo.topics ?? [],
        isForked: repo.fork ?? false,
        isPinned: pinnedNames.has(repo.name),
        pushedAt: repo.pushed_at ? new Date(repo.pushed_at) : null,
        createdAt: repo.created_at ? new Date(repo.created_at) : undefined,
        syncedAt: new Date(),
      },
    })
  );

  return Promise.all(upserts);
}

export async function syncAll() {
  const [profile, repos] = await Promise.all([
    syncGitHubProfile(),
    syncGitHubRepos(),
  ]);

  return {
    profile,
    reposCount: repos.length,
    syncedAt: new Date().toISOString(),
  };
}

// ─── Read from DB ───

export async function getProfileFromDB() {
  return prisma.gitHubProfile.findUnique({ where: { id: 'main' } });
}

export async function getReposFromDB(options?: {
  pinnedOnly?: boolean;
  limit?: number;
  orderBy?: 'stars' | 'updated' | 'name';
}) {
  const { pinnedOnly, limit, orderBy = 'stars' } = options ?? {};

  const orderMap = {
    stars: { stargazersCount: 'desc' as const },
    updated: { pushedAt: 'desc' as const },
    name: { name: 'asc' as const },
  };

  return prisma.gitHubRepo.findMany({
    where: {
      ...(pinnedOnly ? { isPinned: true } : {}),
      isForked: false,
    },
    orderBy: orderMap[orderBy],
    take: limit,
  });
}
