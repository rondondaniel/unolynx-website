import type { Metadata } from 'next';
import { PageShell } from '@/components/PageShell';
import { PrivacyContent } from '@/components/PrivacyContent';

export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'Minimal data. Zero local footprint. Learn how Unolynx handles authentication and ephemeral MCP tool calls.',
};

export default function PrivacyPage() {
  return (
    <PageShell variant="ambient-glow">
      <PrivacyContent />
    </PageShell>
  );
}
