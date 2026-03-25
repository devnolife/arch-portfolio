import { getUserProfile, getPinnedRepos } from '@/lib/github';
import { WindowFrame } from '@/components/ui';
import { InteractiveTerminal } from '@/components/widgets/InteractiveTerminal';
import { FeaturedProjects } from './FeaturedProjects';
import { SocialsWidget } from './SocialsWidget';
import { SpotifyPlayer } from '@/components/widgets/SpotifyPlayer';
import { GitHubCodingStats } from '@/components/widgets/GitHubCodingStats';
import { GitHubActivity } from '@/components/widgets/GitHubActivity';

const FALLBACK_PROJECTS = [
  {
    name: 'arch-portfolio',
    description: 'Arch Linux–inspired developer portfolio built with Next.js',
    url: 'https://github.com/devnolife/arch-portfolio',
    stargazerCount: 12,
    primaryLanguage: { name: 'TypeScript', color: '#3178c6' },
  },
  {
    name: 'dotfiles',
    description: 'Hyprland + Caelestia rice configs',
    url: 'https://github.com/devnolife/dotfiles',
    stargazerCount: 8,
    primaryLanguage: { name: 'Shell', color: '#89e051' },
  },
  {
    name: 'api-gateway',
    description: 'Lightweight API gateway with rate limiting and auth',
    url: 'https://github.com/devnolife/api-gateway',
    stargazerCount: 5,
    primaryLanguage: { name: 'Go', color: '#00ADD8' },
  },
];

export default async function Home() {
  const [profile, pinnedRepos] = await Promise.all([
    getUserProfile(),
    getPinnedRepos(),
  ]);

  const projects = pinnedRepos.length > 0 ? pinnedRepos : FALLBACK_PROJECTS;

  return (
    <div className="h-full overflow-y-auto p-3 sm:p-4 md:p-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:gap-4">
        {/* ═══ TOP ROW ═══ */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
          {/* Terminal / Neofetch */}
          <div className="lg:col-span-7">
            <WindowFrame title="devnolife@arch: ~" className="h-full">
              <InteractiveTerminal profile={profile} />
            </WindowFrame>
          </div>

          {/* Right column: Projects + Socials/Spotify */}
          <div className="flex flex-col gap-3 sm:gap-4 lg:col-span-5">
            <WindowFrame title="~/projects/featured" className="flex-1">
              <FeaturedProjects projects={projects} />
            </WindowFrame>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <WindowFrame title="socials">
                <SocialsWidget />
              </WindowFrame>
              <WindowFrame title="now playing">
                <SpotifyPlayer />
              </WindowFrame>
            </div>
          </div>
        </div>

        {/* ═══ BOTTOM ROW ═══ */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <WindowFrame title="git stats --languages" className="h-full">
              <GitHubCodingStats />
            </WindowFrame>
          </div>
          <div className="lg:col-span-7">
            <WindowFrame title="git log --graph" className="h-full">
              <GitHubActivity />
            </WindowFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
