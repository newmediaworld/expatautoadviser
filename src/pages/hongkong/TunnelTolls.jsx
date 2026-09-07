import MarkdownArticlePage from '../../components/MarkdownArticlePage';
import markdown from '../../content/hong-kong-tunnel-tolls-explained.md?raw';

const HERO_IMG = 'https://images.unsplash.com/photo-1580930091960-eddbf16456e1?w=1200&q=80';

export default function HKTunnelTolls() {
  return (
    <MarkdownArticlePage
      city="hk"
      title="Hong Kong Tunnel Tolls 2026: The Cost of Crossing the Harbour"
      description="Time-Varying Tolls on the three cross-harbour tunnels, plus Tai Lam, Tate's Cairn, Lion Rock and Aberdeen — monthly commute costs and how to set up HKeToll."
      heroImage={HERO_IMG}
      relatedLinks={[
        { label: 'Hong Kong Parking Costs', to: '/hong-kong/parking-costs' },
        { label: 'Hong Kong Buying Guide', to: '/hong-kong/buying-guide' },
        { label: 'Hong Kong New Arrival Guide', to: '/hong-kong/new-arrival' },
        { label: 'Hong Kong Insurance Guide', to: '/hong-kong/insurance-guide' },
      ]}
      markdown={markdown}
    />
  );
}
