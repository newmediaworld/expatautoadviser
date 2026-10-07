import MarkdownArticlePage from '../../components/MarkdownArticlePage';
import EmailCapture from '../../components/EmailCapture';
import markdown from '../../content/hk-expat-bank-account.md?raw';

const HERO_IMG = 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=1200&q=80';

export default function HKBankAccountGuide() {
  return (
    <MarkdownArticlePage
      city="hk"
      title="How to Open a Bank Account in Hong Kong as a New Arrival: Which Banks Say Yes Before Your HKID"
      description="How to open a bank account in Hong Kong as an expat: which banks accept a passport before your HKID, current below-balance fees and remote opening, checked against each bank's own pages in October 2026."
      heroImage={HERO_IMG}
      relatedLinks={[
        { label: 'New Arrival Guide', to: '/hong-kong/new-arrival' },
        { label: 'First Registration Tax Explained', to: '/hong-kong/frt-tax-explained' },
        { label: 'FRT Calculator', to: '/hong-kong/first-registration-tax-calculator' },
      ]}
      markdown={markdown}
    >
      <EmailCapture
        city="hk"
        source="hk-bank-account-guide"
        guideTopic="banking"
        title="📬 Hear when Hong Kong's numbers change"
        subtitle="A short note when bank rules, fees or car costs that affect HK expats change — plus the free Hong Kong Car Buyer Guide on sign-up."
        buttonText="Keep me posted →"
      />
    </MarkdownArticlePage>
  );
}
