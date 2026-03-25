const GITHUB_API = 'https://api.github.com';
const GITHUB_GRAPHQL = 'https://api.github.com/graphql';
const USERNAME = 'devnolife';

function getHeaders() {
  const headers: Record<string, string> = {
    'Accept': 'application/vnd.github.v3+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

export async function getUserProfile() {
  const res = await fetch(`${GITHUB_API}/users/${USERNAME}`, {
    headers: getHeaders(),
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  return res.json();
}

export async function getUserRepos(perPage = 30) {
  const res = await fetch(
    `${GITHUB_API}/users/${USERNAME}/repos?sort=updated&per_page=${perPage}&type=owner`,
    { headers: getHeaders(), next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  return res.json();
}

export async function getContributions() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  // First get user's join date to know how many years to query
  const profileRes = await fetch(`${GITHUB_API}/users/${USERNAME}`, {
    headers: getHeaders(),
    next: { revalidate: 3600 },
  });
  const profile = profileRes.ok ? await profileRes.json() : null;
  const createdAt = profile?.created_at ? new Date(profile.created_at) : new Date('2020-01-01');
  const startYear = createdAt.getFullYear();
  const currentYear = new Date().getFullYear();

  // Build multi-year GraphQL query using aliases
  const yearQueries = [];
  for (let y = startYear; y <= currentYear; y++) {
    const from = `${y}-01-01T00:00:00Z`;
    const to = y === currentYear ? new Date().toISOString() : `${y}-12-31T23:59:59Z`;
    yearQueries.push(`
      y${y}: contributionsCollection(from: "${from}", to: "${to}") {
        contributionCalendar {
          totalContributions
        }
        totalCommitContributions
      }
    `);
  }

  // Current year also gets the full graph data
  const query = `query {
    user(login: "${USERNAME}") {
      createdAt
      ${yearQueries.join('\n')}
      current: contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              color
            }
          }
        }
        totalCommitContributions
      }
    }
  }`;

  const res = await fetch(GITHUB_GRAPHQL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;
  const data = await res.json();
  const user = data?.data?.user;
  if (!user) return null;

  // Aggregate all-time totals
  let allTimeContributions = 0;
  let allTimeCommits = 0;
  const perYear: { year: number; contributions: number; commits: number }[] = [];

  for (let y = startYear; y <= currentYear; y++) {
    const yearData = user[`y${y}`];
    if (yearData) {
      const contribs = yearData.contributionCalendar?.totalContributions ?? 0;
      const commits = yearData.totalCommitContributions ?? 0;
      allTimeContributions += contribs;
      allTimeCommits += commits;
      perYear.push({ year: y, contributions: contribs, commits });
    }
  }

  // Calculate coding time estimates (avg ~30 min per commit)
  const MINUTES_PER_COMMIT = 30;
  const totalMinutes = allTimeCommits * MINUTES_PER_COMMIT;
  const accountAgeDays = Math.max(1, Math.floor((Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24)));
  const accountAgeWeeks = Math.max(1, accountAgeDays / 7);
  const accountAgeYears = Math.max(1, accountAgeDays / 365);

  return {
    // Current year graph
    ...user.current?.contributionCalendar,
    // All-time stats
    allTimeContributions,
    allTimeCommits,
    perYear,
    // Coding time estimates
    codingTime: {
      totalHours: Math.round(totalMinutes / 60),
      avgPerDay: Number((totalMinutes / 60 / accountAgeDays).toFixed(1)),
      avgPerWeek: Number((totalMinutes / 60 / accountAgeWeeks).toFixed(1)),
      avgPerYear: Math.round(totalMinutes / 60 / accountAgeYears),
    },
    accountCreated: createdAt.toISOString(),
  };
}

export async function getPinnedRepos() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return [];

  const query = `query {
    user(login: "${USERNAME}") {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            homepageUrl
            stargazerCount
            forkCount
            primaryLanguage {
              name
              color
            }
            repositoryTopics(first: 5) {
              nodes {
                topic { name }
              }
            }
          }
        }
      }
    }
  }`;

  const res = await fetch(GITHUB_GRAPHQL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return [];
  const data = await res.json();
  return data?.data?.user?.pinnedItems?.nodes || [];
}

export async function getLanguageStats() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  const query = `query {
    user(login: "${USERNAME}") {
      repositories(first: 100, ownerAffiliations: OWNER, isFork: false, orderBy: {field: PUSHED_AT, direction: DESC}) {
        totalCount
        nodes {
          languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
            edges {
              size
              node {
                name
                color
              }
            }
          }
        }
      }
    }
  }`;

  const res = await fetch(GITHUB_GRAPHQL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;
  const json = await res.json();
  const repos = json?.data?.user?.repositories;
  if (!repos) return null;

  // Aggregate language bytes across all repos
  const langMap: Record<string, { size: number; color: string }> = {};
  for (const repo of repos.nodes) {
    for (const edge of repo.languages.edges) {
      const name = edge.node.name;
      if (!langMap[name]) {
        langMap[name] = { size: 0, color: edge.node.color || '#8b8b8b' };
      }
      langMap[name].size += edge.size;
    }
  }

  const totalBytes = Object.values(langMap).reduce((sum, l) => sum + l.size, 0);
  const languages = Object.entries(langMap)
    .map(([name, { size, color }]) => ({
      name,
      size,
      color,
      percent: totalBytes > 0 ? (size / totalBytes) * 100 : 0,
    }))
    .sort((a, b) => b.size - a.size);

  return {
    totalRepos: repos.totalCount,
    totalBytes,
    languages,
  };
}
