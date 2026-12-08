import MarkdownArticlePage from '../../components/MarkdownArticlePage';
import FAQ from '../../components/FAQ';
import markdown from '../../content/best-family-cars-singapore-uk-expats.md?raw';
import { BEST_FAMILY_CARS_FAQ } from '../../content/bestFamilyCarsFaq.js';

const HERO_IMG = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80';

// FAQPage schema for this route is emitted at prerender time from the same
// BEST_FAMILY_CARS_FAQ array (prerender.mjs META), so visible FAQ and schema match.
export default function SGBestFamilyCars() {
  return (
    <MarkdownArticlePage
      city="sg"
      title="Best Family Car in Singapore 2026: 7-Seat, SUV & Used"
      description="What's the best family car in Singapore? Toyota Sienta Hybrid: 7 seats in Cat A, lowest 10-year cost we modelled. Plus best 5-seat, SUV and used picks."
      heroImage={HERO_IMG}
      relatedLinks={[
        { label: 'COE Bidding Strategy', to: '/singapore/coe-bidding-strategy' },
        { label: 'Funding a Car Purchase', to: '/singapore/funding-car-purchase' },
        { label: 'Singapore Car Loans', to: '/singapore/car-loans' },
        { label: 'Singapore Used-Car Buying Guide', to: '/singapore/buying-guide' },
        { label: 'Road Tax & Vehicle Fees', to: '/singapore/road-tax-vehicle-fees' },
      ]}
      markdown={markdown}
    >
      <FAQ city="sg" items={BEST_FAMILY_CARS_FAQ} />
    </MarkdownArticlePage>
  );
}
