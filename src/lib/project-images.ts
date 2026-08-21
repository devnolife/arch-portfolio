/**
 * Project image mapping — ganti path placeholder dengan gambar asli nanti.
 * Key = nama repository (lowercase), Value = path relatif dari /public
 */
const PROJECT_IMAGES: Record<string, string> = {
  'arch-portfolio': '/projects/arch-portfolio.svg',
  'dotfiles': '/projects/dotfiles.svg',
  'api-gateway': '/projects/api-gateway.svg',
};

const DEFAULT_IMAGE = '/projects/default.svg';

export function getProjectImage(repoName: string): string {
  return PROJECT_IMAGES[repoName.toLowerCase()] ?? DEFAULT_IMAGE;
}
