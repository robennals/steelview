import type { Metadata } from 'next';
import { loadDraftTopics } from '@/lib/content/load';
import { TopicRows } from '@/components/home/topic-rows';

export const metadata: Metadata = {
  title: 'Drafts',
  description: 'Topics still being worked on.',
  alternates: { canonical: '/drafts' },
  robots: { index: false },
};

/** The topics not yet published, for the editor: nothing on the site links here. */
export default async function DraftsPage() {
  const topics = await loadDraftTopics();

  return (
    <main className="sv-home">
      <header className="sv-home__hero">
        <h1 className="sv-home__tagline">Drafts</h1>
        <p>{topics.length > 0 ? 'Topics still being worked on, not yet published.' : 'Every topic is published.'}</p>
      </header>
      <TopicRows topics={topics} />
    </main>
  );
}
