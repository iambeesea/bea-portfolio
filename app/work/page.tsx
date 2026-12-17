import type { Metadata } from 'next';
import { MaskText } from '@/components/site/MaskText';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { WorkFilter } from '@/components/work/WorkFilter';
import { getPortfolioContent } from '@/lib/content';
import { categories } from '@/lib/work';

export const revalidate = 300;

const title = 'Work — Software, AI Automation, AI Video, Websites & Design';
const description =
  'Every project by Beatrice Capule, filterable by role: software and apps, AI automation, AI video, client websites, and UI/UX and branding.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work' },
  openGraph: { title, description, url: '/work' },
};

export default async function WorkIndexPage() {
  const { projects } = await getPortfolioContent();
  const filters = categories.map((c) => ({ slug: c.slug, label: c.label, projects: c.projects }));

  return (
    <>
      <SiteNav />
      <main id="top" className="page-in">
        <header className="container-wide pt-[calc(var(--nav-h)+clamp(48px,8vw,112px))] pb-[clamp(40px,6vw,72px)]">
          <p data-load="fade" className="text-eyebrow m-0">
            Work
          </p>
          <MaskText as="h1" lines={['Everything I’ve', 'designed, built and made.']} className="m-0 mt-4 text-display" delay={1} load />
          <p data-load className="m-0 mt-8 max-w-[50ch] text-lede text-body" style={{ ['--i' as string]: 2 }}>
            {projects.length} projects across software, automation, AI video, client websites and design. Filter by the kind of work you’re
            hiring for.
          </p>
        </header>
        <section aria-labelledby="projects-heading" className="container-wide pb-[clamp(88px,12vw,168px)]">
          <h2 id="projects-heading" className="sr-only">
            Projects
          </h2>
          <WorkFilter projects={projects} filters={filters} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
