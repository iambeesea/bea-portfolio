import { sendContactMessage } from '@/app/actions/contact';
import { About } from '@/components/home/About';
import { Contact } from '@/components/home/Contact';
import { ExperienceTimeline } from '@/components/home/ExperienceTimeline';
import { Hero } from '@/components/home/Hero';
import { Skills } from '@/components/home/Skills';
import { Work } from '@/components/home/Work';
import { JsonLd } from '@/components/seo/JsonLd';
import { HashRedirect } from '@/components/site/HashRedirect';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { getPortfolioContent } from '@/lib/content';

// Rendered on the server and cached; content edited in Supabase appears
// within five minutes without a redeploy.
export const revalidate = 300;

export default async function HomePage() {
  const content = await getPortfolioContent();
  const current = content.experience[0];

  return (
    <>
      <JsonLd projects={content.projects} />
      <SiteNav />
      <main className="page-in">
        <Hero currentRole={current ? { role: current.role, company: current.company } : undefined} />
        <Work projects={content.projects} />
        <About work={content.experience} leadership={content.leadership} education={content.education} />
        <ExperienceTimeline work={content.experience} leadership={content.leadership} education={content.education} />
        <Skills />
        <Contact sendMessage={sendContactMessage} />
      </main>
      <SiteFooter dark />
      <HashRedirect />
    </>
  );
}
