import type { Metadata } from 'next';
import { DocsContent } from '@/components/DocsContent';
import { PageShell } from '@/components/PageShell';

export const metadata: Metadata = {
  title: 'Documentation',
  description:
    'Everything you need to connect Unolynx inside your AI assistant with a single prompt.',
};

export default function DocsPage() {
  return (
    <PageShell variant="ambient-glow">
      <DocsContent />
    </PageShell>
  );
}
