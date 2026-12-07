export type PortfolioThemeId = 'nocturne' | 'emerald' | 'azure' | 'crimson';

export interface PortfolioTheme {
  id: PortfolioThemeId;
  name: string;
  subtitle: string;
  ground: string;
  accent: string;
  secondary: string;
  tertiary: string;
  highlight: string;
  auraPrimary: string;
  auraSecondary: string;
}

export const PORTFOLIO_THEMES: Record<PortfolioThemeId, PortfolioTheme> = {
  nocturne: {
    id: 'nocturne',
    name: 'Nocturne Gold',
    subtitle: 'Burnished Gold & Sapphire',
    ground: '#060913',
    accent: '#F5C451',
    secondary: '#34D399',
    tertiary: '#38BDF8',
    highlight: '#FB7185',
    auraPrimary: 'rgba(245, 196, 81, 0.065)',
    auraSecondary: 'rgba(56, 189, 248, 0.035)',
  },
  emerald: {
    id: 'emerald',
    name: 'Obsidian Jade',
    subtitle: 'Jade Matrix & Deep Slate',
    ground: '#050D0B',
    accent: '#10B981',
    secondary: '#38BDF8',
    tertiary: '#F5C451',
    highlight: '#A7F3D0',
    auraPrimary: 'rgba(16, 185, 129, 0.07)',
    auraSecondary: 'rgba(56, 189, 248, 0.035)',
  },
  azure: {
    id: 'azure',
    name: 'Midnight Azure',
    subtitle: 'Sky Telemetry & Cobalt',
    ground: '#060B17',
    accent: '#38BDF8',
    secondary: '#A78BFA',
    tertiary: '#34D399',
    highlight: '#F5C451',
    auraPrimary: 'rgba(56, 189, 248, 0.07)',
    auraSecondary: 'rgba(167, 139, 250, 0.04)',
  },
  crimson: {
    id: 'crimson',
    name: 'Velvet Crimson',
    subtitle: 'Coral Rose & Obsidian',
    ground: '#0C060E',
    accent: '#FB7185',
    secondary: '#F5C451',
    tertiary: '#38BDF8',
    highlight: '#FFD97D',
    auraPrimary: 'rgba(251, 113, 133, 0.07)',
    auraSecondary: 'rgba(245, 196, 81, 0.035)',
  },
};

export const THEME_LIST: PortfolioTheme[] = Object.values(PORTFOLIO_THEMES);
