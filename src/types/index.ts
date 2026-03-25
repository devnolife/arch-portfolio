export interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
  fork: boolean;
}

export interface ContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: string;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface WakaTimeStats {
  total_seconds: number;
  human_readable_total: string;
  daily_average: number;
  human_readable_daily_average: string;
  languages: WakaTimeLanguage[];
  editors: { name: string; percent: number }[];
  operating_systems: { name: string; percent: number }[];
}

export interface WakaTimeLanguage {
  name: string;
  total_seconds: number;
  percent: number;
  text: string;
}

export interface SpotifyTrack {
  name: string;
  artist: string;
  album: string;
  albumImageUrl: string;
  songUrl: string;
  isPlaying: boolean;
  progress_ms?: number;
  duration_ms?: number;
}

export interface ExperienceItem {
  hash: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  name: string;
  institution: string;
  year: string;
  description: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  status: 'active' | 'expired' | 'permanent';
}
