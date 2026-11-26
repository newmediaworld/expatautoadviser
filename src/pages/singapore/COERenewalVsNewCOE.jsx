import MarkdownArticlePage from '../../components/MarkdownArticlePage';
import markdown from '../../content/coe-renewal-vs-new-coe-singapore.md?raw';

const HERO_IMG = 'https://images.unsplash.com/photo-1449280429541-0214e229317b?w=1200&q=80';

export default function SGCOERenewalVsNewCOE() {
  return (
    <MarkdownArticlePage
      city="sg"
      title="Renew COE or Buy a New Car? How to Run the Numbers in Singapore"
      description="Renew COE or buy a new car in Singapore? Compare the PQP with spot premiums, the PARF you give up and the new 5% rebate, by months left."
      heroImage={HERO_IMG}
      relatedLinks={[
        { label: 'COE System Explained', to: '/singapore/coe-guide' },
        { label: 'COE Bidding Strategy', to: '/singapore/coe-bidding-strategy' },
        { label: 'On-Road Price Calculator', to: '/singapore/car-on-road-price-calculator' },
        { label: 'Selling Your Car (PARF + COE)', to: '/singapore/selling-guide' },
        { label: 'Road Tax & Vehicle Fees', to: '/singapore/road-tax-vehicle-fees' },
      ]}
      markdown={markdown}
    />
  );
}
