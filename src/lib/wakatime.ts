const WAKATIME_API = 'https://wakatime.com/api/v1';

function getHeaders(): Record<string, string> {
  const apiKey = process.env.WAKATIME_API_KEY;
  if (!apiKey) return {};
  const encoded = Buffer.from(apiKey).toString('base64');
  return {
    'Authorization': `Basic ${encoded}`,
  };
}

export async function getCodingStats(range = 'last_7_days') {
  const apiKey = process.env.WAKATIME_API_KEY;
  if (!apiKey) return null;

  const res = await fetch(`${WAKATIME_API}/users/current/stats/${range}`, {
    headers: getHeaders(),
    next: { revalidate: 1800 },
  });

  if (!res.ok) return null;
  const data = await res.json();
  return data.data;
}

export async function getTodayStats() {
  const apiKey = process.env.WAKATIME_API_KEY;
  if (!apiKey) return null;

  const res = await fetch(`${WAKATIME_API}/users/current/summaries?range=today`, {
    headers: getHeaders(),
    next: { revalidate: 1800 },
  });

  if (!res.ok) return null;
  const data = await res.json();
  return data.data?.[0];
}

export async function getAllTimeSinceToday() {
  const apiKey = process.env.WAKATIME_API_KEY;
  if (!apiKey) return null;

  const res = await fetch(`${WAKATIME_API}/users/current/all_time_since_today`, {
    headers: getHeaders(),
    next: { revalidate: 1800 },
  });

  if (!res.ok) return null;
  const data = await res.json();
  return data.data;
}
