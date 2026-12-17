import type { Metadata } from 'next';
import { ContactContent } from '@/components/ContactContent';
import { PageShell } from '@/components/PageShell';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Questions about MCP setup, enterprise assistant rollouts, or security? Get in touch with Unolynx.',
};

export default function ContactPage() {
  return (
    <PageShell variant="ambient-glow">
      <ContactContent />
    </PageShell>
  );
}
