import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';

// Only the landing bar carries links: on docs pages the sidebar is the navigation.
const links = [
  { text: 'Learn', url: '/docs' },
  { text: 'Roadmap', url: '/docs/roadmap' },
  { text: 'Glossary', url: '/docs/glossary' },
];

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout {...baseOptions()} links={links}>
      {children}
    </HomeLayout>
  );
}
