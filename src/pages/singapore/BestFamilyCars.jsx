import MarkdownArticlePage from '../../components/MarkdownArticlePage';
import markdown from '../../content/best-family-cars-singapore-uk-expats.md?raw';

const HERO_IMG = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80';

export default function SGBestFamilyCars() {
  return (
    <MarkdownArticlePage
      city="sg"
      title="Family Car Singapore 2026: Cat A or Cat B, 10-Year Costs"
      description="A family car Singapore decision guide for UK expats: Cat A or Cat B, five seats or seven, new or three years old, with a modelled ten-year cost table per shortlist car."
      heroImage={HERO_IMG}
      relatedLinks={[
        { label: 'COE Bidding Strategy', to: '/singapore/coe-bidding-strategy' },
        { label: 'Funding a Car Purchase', to: '/singapore/funding-car-purchase' },
        { label: 'Singapore Car Loans', to: '/singapore/car-loans' },
        { label: 'Singapore Used-Car Buying Guide', to: '/singapore/buying-guide' },
        { label: 'Road Tax & Vehicle Fees', to: '/singapore/road-tax-vehicle-fees' },
      ]}
      markdown={markdown}
    />
  );
}
