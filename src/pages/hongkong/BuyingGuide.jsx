import MarkdownArticlePage from '../../components/MarkdownArticlePage';
import markdown from '../../content/buying-a-car-hong-kong-parking-reality.md?raw';

const HERO_IMG = 'https://images.unsplash.com/photo-1678443409766-c65816066673?w=1200&q=80';

export default function HKBuyingGuide() {
  return (
    <MarkdownArticlePage
      city="hk"
      title="Buying a Car in Hong Kong 2026: The Real Cost, Start to Finish"
      description="What a car in Hong Kong actually costs: first registration tax, the parking reality, worked budgets, chauffeur vs taxi, and whether owning is worth it at all."
      heroImage={HERO_IMG}
      heroPosition="center 35%"
      relatedLinks={[
        { label: 'FRT Explained', to: '/hong-kong/frt-tax-explained' },
        { label: 'Insurance Guide', to: '/hong-kong/insurance-guide' },
        { label: 'Selling Your Car', to: '/hong-kong/selling-guide' },
      ]}
      markdown={markdown}
    />
  );
}
