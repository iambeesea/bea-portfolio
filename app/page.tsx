import { sendContactMessage } from '@/app/actions/contact';
import { About } from '@/components/home/About';
import { AppSpotlight } from '@/components/home/AppSpotlight';
import { Contact } from '@/components/home/Contact';
import { DesignWork } from '@/components/home/DesignWork';
import { ExperienceTimeline } from '@/components/home/ExperienceTimeline';
import { Expertise } from '@/components/home/Expertise';
import { Hero } from '@/components/home/Hero';
import { Numbers } from '@/components/home/Numbers';
import { ToolMarquee } from '@/components/home/ToolMarquee';
import { Showreel } from '@/components/home/Showreel';
import { StudioTeaser } from '@/components/home/StudioTeaser';
import { Systems } from '@/components/home/Systems';
import { Websites } from '@/components/home/Websites';
import { WhyHire } from '@/components/home/WhyHire';
import { Work } from '@/components/home/Work';
import { JsonLd } from '@/components/seo/JsonLd';
import { HashRedirect } from '@/components/site/HashRedirect';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { getPortfolioContent } from '@/lib/content';
import { automations, clientSites, videos } from '@/lib/work';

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
        <WhyHire />
        <Numbers
          stats={[
            { value: content.projects.length, label: 'Projects in this portfolio', tone: 'panel' },
            { value: clientSites(content.projects).length, label: 'Client websites', tone: 'panel' },
            { value: automations.length, label: 'Automations in production', tone: 'accent' },
            { value: videos.length, label: 'Films and reels', tone: 'dark' },
          ]}
        />
        <ToolMarquee />
        <Work projects={content.projects} />
        <AppSpotlight />
        <Showreel />
        <Systems projects={content.projects} />
        <Websites projects={content.projects} />
        <StudioTeaser />
        <DesignWork projects={content.projects} />
        <Expertise />
        <About work={content.experience} leadership={content.leadership} education={content.education} />
        <ExperienceTimeline
          work={content.experience}
          leadership={content.leadership}
          education={content.education}
          projects={content.projects}
        />
        <Contact sendMessage={sendContactMessage} />
      </main>
      <SiteFooter dark />
      <HashRedirect />
    </>
  );
}
