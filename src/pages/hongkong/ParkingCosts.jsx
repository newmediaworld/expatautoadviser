import MarkdownArticlePage from '../../components/MarkdownArticlePage';
import markdown from '../../content/hong-kong-parking-costs-expats.md?raw';

const HERO_IMG = 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=1200&q=80';

export default function HKParkingCosts() {
  return (
    <MarkdownArticlePage
      city="hk"
      title="Hong Kong Parking Costs 2026: HK$1,500–HK$12,000 a Month"
      description="What a parking space costs by district — Central, Mid-Levels, Kowloon, New Territories — plus the two costs most budgets miss and what they do to buy-vs-lease."
      heroImage={HERO_IMG}
      relatedLinks={[
        { label: 'Hong Kong Buying Guide', to: '/hong-kong/buying-guide' },
        { label: 'Hong Kong Leasing Guide', to: '/hong-kong/leasing-guide' },
        { label: 'Should I Get a Car in HK?', to: '/hong-kong/should-i-get-a-car' },
        { label: 'First Registration Tax Explained', to: '/hong-kong/frt-tax-explained' },
        { label: 'Tunnel Tolls Explained', to: '/hong-kong/tunnel-tolls-explained' },
      ]}
      markdown={markdown}
    />
  );
}
