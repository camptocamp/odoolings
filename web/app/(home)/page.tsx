import Link from 'next/link';
import {
  ArrowRight,
  BookOpenCheck,
  Boxes,
  Container,
  Factory,
  Flame,
  GitPullRequest,
  Terminal,
  Wrench,
} from 'lucide-react';
import { Card, CardGrid, type Tone } from '@/components/card';
import { HeroCta } from '@/components/hero-cta';
import { HeroTerminal } from '@/components/hero-terminal';
import { JsonLd } from '@/components/json-ld';
import { OdoolingsWordmark } from '@/components/odoolings-wordmark';
import { chapterIdFromUrl, isJourneyChapter } from '@/lib/chapter-id';
import { authorId, courseId, courseName, isIndexableDocsPage } from '@/lib/seo';
import { appDescription, appName, canonicalUrl, gitConfig } from '@/lib/shared';
import { source } from '@/lib/source';

const TIERS: { icon: typeof Wrench; name: string; parts: string; blurb: string; tone: Tone; href: string }[] = [
  {
    icon: Wrench,
    name: 'Foundations',
    href: '/docs/00-orientation/01-what-odoo-is',
    parts: 'Parts 0–3 · ch 1–20',
    blurb: 'Environment, ORM, views, security. Build and ship a clean custom module.',
    tone: 'sage',
  },
  {
    icon: BookOpenCheck,
    name: 'Professional',
    href: '/docs/04-odoo-business/21-the-business-spine',
    parts: 'Parts 4–7 · ch 21–43',
    blurb: 'Extend core apps safely, write tests, build OWL UI, debug anything.',
    tone: 'sky',
  },
  {
    icon: GitPullRequest,
    name: 'Expert / Integrator',
    href: '/docs/08-oca-way/44-oca-safari',
    parts: 'Parts 8–9 · ch 44–56',
    blurb: 'Work the OCA way: contributions, migrations, performance, deployments.',
    tone: 'violet',
  },
];

const DEEP_DIVES: { icon: typeof Wrench; name: string; eyebrow: string; blurb: string; tone: Tone; href: string }[] = [
  {
    icon: Boxes,
    name: 'Inventory',
    eyebrow: 'Deep dive · 15 chapters',
    blurb: 'Warehouses, locations, transfers, routes, replenishment, lots, packages, valuation, and the code underneath. From the first shelf to a real project.',
    tone: 'sage',
    href: '/docs/10-deep-dive-inventory/inv01-the-warehouse-map',
  },
  {
    icon: Factory,
    name: 'Manufacturing',
    eyebrow: 'Deep dive · being written',
    blurb: 'Bills of materials, manufacturing orders, work centers, planning, traceability, subcontracting, costing, repairs, and the code underneath.',
    tone: 'sand',
    href: '/docs/11-deep-dive-manufacturing/mrp01-the-factory-map',
  },
];

const FEATURES: { icon: typeof Terminal; title: string; body: string }[] = [
  {
    icon: Terminal,
    title: 'Your code, checked',
    body: 'odoolings, a rustlings-style CLI, inspects your actually running Odoo after every hands-on section and tells you exactly what is missing, with hints.',
  },
  {
    icon: Flame,
    title: 'Practice, not prose',
    body: 'Quizzes with instant feedback, per-chapter completion, streaks. All stored in your browser: no account, no tracking.',
  },
  {
    icon: Container,
    title: 'Real integrator workflow',
    body: 'Docker-first environment, checkpoint diffs after every chapter, and the same conventions used in OCA and professional Odoo teams.',
  },
];

const CHAPTERS = source
  .getPages()
  .filter(isIndexableDocsPage)
  .map((p) => ({ id: chapterIdFromUrl(p.url), url: p.url, title: p.data.title }))
  .filter((c) => c.id !== null && isJourneyChapter(c.id))
  .sort((a, b) => a.id!.localeCompare(b.id!)) as { id: string; url: string; title: string }[];

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': authorId,
      name: 'Ronit Jadhav',
      url: 'https://github.com/ronitjadhav',
      sameAs: ['https://github.com/ronitjadhav'],
    },
    {
      '@type': 'WebSite',
      '@id': `${canonicalUrl()}#website`,
      url: canonicalUrl(),
      name: appName,
      alternateName: courseName,
      description: appDescription,
      inLanguage: 'en',
    },
    {
      '@type': 'Course',
      '@id': courseId,
      url: canonicalUrl(),
      name: courseName,
      description: appDescription,
      provider: { '@id': authorId },
      author: { '@id': authorId },
      isAccessibleForFree: true,
      inLanguage: 'en',
      educationalLevel: 'Beginner to advanced',
      learningResourceType: 'Hands-on tutorial',
      audience: {
        '@type': 'EducationalAudience',
        audienceType: 'Python developers learning Odoo development',
      },
      teaches: [
        'Odoo 19 module development',
        'Odoo ORM, models, and fields',
        'Odoo views, security, and business logic',
        'Odoo testing, debugging, and OWL frontend development',
        'OCA conventions and contribution practices',
      ],
      hasPart: CHAPTERS.map(({ id, url, title }) => ({
        '@type': 'LearningResource',
        '@id': `${canonicalUrl(url)}#lesson`,
        url: canonicalUrl(url),
        name: title,
        position: Number(id),
        learningResourceType: 'Lesson',
      })),
    },
  ],
} as const;

const repo = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;
const footerLink = 'underline underline-offset-2 transition-colors hover:text-fd-foreground';

export default function HomePage() {
  return (
    <div
      id="main-content"
      tabIndex={-1}
      className="flex flex-1 flex-col gap-3 px-3 pb-3 focus:outline-none"
    >
      <JsonLd data={STRUCTURED_DATA} />
      {/* hero */}
      <section className="overflow-hidden rounded-(--radius-card) bg-(--hero-surface) text-(--hero-foreground)">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-28">
          <div>
            <p className="text-[0.6875rem] leading-none font-semibold tracking-[0.08em] text-(--hero-muted) uppercase sm:tracking-[0.14em]">
              Free Odoo 19 development tutorial<span className="hidden sm:inline"> · Open source</span>
            </p>
            <OdoolingsWordmark className="mt-8" />
            <p className="mt-10 max-w-lg text-pretty text-2xl font-medium tracking-tight sm:text-3xl">
              Learn Odoo development by building <span className="text-brand">real modules</span>.
            </p>
            <p className="mt-4 max-w-lg text-pretty text-(--hero-muted)">
              From your first Python module to{' '}
              <span className="whitespace-nowrap">OCA-quality</span> contributions, with every step
              checked against your own running Odoo Community.
            </p>
            <div className="mt-9">
              <HeroCta chapters={CHAPTERS} />
            </div>
          </div>
          <HeroTerminal />
        </div>
      </section>

      {/* what makes it different */}
      <section className="page-x rounded-(--radius-card) bg-fd-card py-16">
        <p className="eyebrow text-fd-muted-foreground">Why this one</p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
          A free Odoo tutorial built for practice, not reading.
        </h2>
        <p className="mt-4 max-w-2xl text-pretty text-fd-muted-foreground">
          Made for Python developers who are new to Odoo, the lessons connect ORM,
          security, views, testing, OWL, and OCA practices through one working project.
        </p>
        <CardGrid cols={3} className="mt-10">
          {FEATURES.map((f) => (
            <Card key={f.title} title={f.title} icon={<f.icon className="size-4" />}>
              {f.body}
            </Card>
          ))}
        </CardGrid>
      </section>

      {/* learning path */}
      <section className="page-x rounded-(--radius-card) bg-fd-card py-16">
        <p className="eyebrow text-fd-muted-foreground">The path</p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
          One project, three tiers.
        </h2>
        <p className="mt-4 max-w-xl text-fd-muted-foreground">
          56 chapters, one capstone project, and a checkpoint to diff against after every
          single one.
        </p>
        <CardGrid cols={3} className="mt-10">
          {TIERS.map((t, i) => (
            <Card
              key={t.name}
              tone={t.tone}
              eyebrow={`Tier ${i + 1}`}
              title={t.name}
              icon={<t.icon className="size-4" />}
              href={t.href}
            >
              <span className="mb-2 block text-xs font-medium text-fd-foreground/60">
                {t.parts}
              </span>
              {t.blurb}
              <span className="mt-3 flex items-center gap-1 text-xs font-medium text-fd-primary">
                Start this tier <ArrowRight className="size-3" />
              </span>
            </Card>
          ))}
        </CardGrid>
        <div className="mt-10">
          <Link
            href="/docs/00-orientation/01-what-odoo-is"
            className="group inline-flex items-center gap-2 font-medium text-fd-primary"
          >
            Begin with chapter 1
            <ArrowRight className="size-4 transition-transform duration-300 ease-(--ease-out-soft) group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      {/* deep dives */}
      <section className="page-x rounded-(--radius-card) bg-fd-card py-16">
        <p className="eyebrow text-fd-muted-foreground">Deep dives</p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
          One domain, all the way down.
        </h2>
        <p className="mt-4 max-w-2xl text-pretty text-fd-muted-foreground">
          The journey gives every topic one pass. A deep dive takes one domain from zero to
          professional, every setting and every option, in the simplest words we have. Start
          one directly when a project needs it: each has its own database and{' '}
          <code>odoolings start</code> builds it for you.
        </p>
        <CardGrid cols={3} className="mt-10">
          {DEEP_DIVES.map((d) => (
            <Card
              key={d.name}
              tone={d.tone}
              eyebrow={d.eyebrow}
              title={d.name}
              icon={<d.icon className="size-4" />}
              href={d.href}
            >
              {d.blurb}
              <span className="mt-3 flex items-center gap-1 text-xs font-medium text-fd-primary">
                Start the deep dive <ArrowRight className="size-3" />
              </span>
            </Card>
          ))}
        </CardGrid>
      </section>

      <footer className="page-x flex flex-col gap-2 pt-6 pb-8 text-sm text-fd-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:pb-16">
        <p>
          Free and open source. Prose and images are{' '}
          <a href={`${repo}/blob/${gitConfig.branch}/LICENSE-content`} className={footerLink}>
            CC BY-SA 4.0
          </a>
          , code is{' '}
          <a href={`${repo}/blob/${gitConfig.branch}/LICENSE-code`} className={footerLink}>
            AGPL-3.0
          </a>
          .
        </p>
        <a href={repo} className={footerLink}>
          Source on GitHub
        </a>
      </footer>
    </div>
  );
}
