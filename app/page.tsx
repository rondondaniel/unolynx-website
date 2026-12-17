import { AssistantLogos } from '@/components/AssistantLogos';
import { LandingContent } from '@/components/LandingContent';
import { PageShell } from '@/components/PageShell';

export default function HomePage() {
  return (
    <PageShell variant="hero-wave">
      <LandingContent logos={<AssistantLogos />} />
    </PageShell>
  );
}
