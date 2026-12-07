import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { OdoolingsLogo } from '@/components/odoolings-wordmark';
import { gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <OdoolingsLogo />,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}

// Only the landing bar and the 404 page carry links: on docs pages the sidebar is the navigation.
export const homeLinks = [
  { text: 'Learn', url: '/docs' },
  { text: 'Roadmap', url: '/docs/roadmap' },
  { text: 'Glossary', url: '/docs/glossary' },
];
