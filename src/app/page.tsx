import { getUserProfile, getPinnedRepos } from '@/lib/github';
import { WindowFrame } from '@/components/ui';
import { TiltCard } from '@/components/ui/TiltCard';
import { InteractiveTerminal } from '@/components/widgets/InteractiveTerminal';
import { FeaturedProjects } from './FeaturedProjects';
import { SocialsWidget } from './SocialsWidget';
import { SpotifyPlayer } from '@/components/widgets/SpotifyPlayer';
import { GitHubCodingStats } from '@/components/widgets/GitHubCodingStats';
import { GitHubActivity } from '@/components/widgets/GitHubActivity';
import { HeroSection } from './HeroSection';
import { StaggerContainer, StaggerItem } from './StaggerAnimations';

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
    <div className="gradient-mesh h-full overflow-y-auto p-3 sm:p-4 md:p-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:gap-4">
        {/* ═══ HERO SECTION ═══ */}
        <HeroSection profile={profile} />

        <StaggerContainer>
          {/* ═══ TOP ROW ═══ */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12 lg:grid-cols-12">
            {/* Terminal / Neofetch — hero widget */}
            <StaggerItem className="md:col-span-7 lg:col-span-7">
              <TiltCard>
                <WindowFrame title="devnolife@arch: ~" className="h-full min-h-[260px] sm:min-h-[340px] md:min-h-[380px]">
                  <InteractiveTerminal profile={profile} />
                </WindowFrame>
              </TiltCard>
            </StaggerItem>

            {/* Right column: Projects + Socials/Spotify */}
            <div className="flex flex-col gap-3 sm:gap-4 md:col-span-5 lg:col-span-5">
              <StaggerItem className="flex-1">
                <TiltCard>
                  <WindowFrame title="~/projects/featured" className="h-full">
                    <FeaturedProjects projects={projects} />
                  </WindowFrame>
                </TiltCard>
              </StaggerItem>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <StaggerItem>
                  <TiltCard>
                    <WindowFrame title="socials" className="h-full">
                      <SocialsWidget />
                    </WindowFrame>
                  </TiltCard>
                </StaggerItem>
                <StaggerItem>
                  <TiltCard>
                    <WindowFrame title="now playing" className="h-full">
                      <SpotifyPlayer />
                    </WindowFrame>
                  </TiltCard>
                </StaggerItem>
              </div>
            </div>
          </div>

          {/* ═══ BOTTOM ROW ═══ */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12 lg:grid-cols-12">
            <StaggerItem className="md:col-span-5 lg:col-span-5">
              <TiltCard>
                <WindowFrame title="git stats --languages" className="h-full">
                  <GitHubCodingStats />
                </WindowFrame>
              </TiltCard>
            </StaggerItem>
            <StaggerItem className="md:col-span-7 lg:col-span-7">
              <TiltCard>
                <WindowFrame title="git log --graph" className="h-full min-h-[280px]">
                  <GitHubActivity />
                </WindowFrame>
              </TiltCard>
            </StaggerItem>
          </div>
        </StaggerContainer>
      </div>
    </div>
  );
}
