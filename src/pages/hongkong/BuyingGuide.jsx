import MarkdownArticlePage from '../../components/MarkdownArticlePage';
import markdown from '../../content/buying-a-car-hong-kong-parking-reality.md?raw';

const HERO_IMG = 'https://images.unsplash.com/photo-1678443409766-c65816066673?w=1200&q=80';

export default function HKBuyingGuide() {
  return (
    <MarkdownArticlePage
      city="hk"
      title="Cost of Owning a Car in Hong Kong: What It Actually Costs You Per Year"
      description="The cost of owning a car in Hong Kong per year, split into cash cost and true cost, with and without parking. Annual table and three worked scenarios."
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
