import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';

const UPDATED = '8 December 2026';

const RATES = [
  {
    name: 'Link placement',
    price: 'USD 60',
    detail:
      'One link added to a relevant sentence in an existing guide, labelled as sponsored. Stays live for as long as the page exists, and at least 12 months.',
  },
  {
    name: 'Link on a top page',
    price: 'USD 90',
    detail:
      'The same, on one of our most-read guides: Hong Kong First Registration Tax explained, child car seats, the FRT calculator, licence conversion, or best family cars.',
  },
  {
    name: 'Sponsored article',
    price: 'USD 150',
    detail:
      'An article you write for our readers, 800 to 1,200 words with up to two links to your site. We edit it and check its facts before it goes live. Labelled as sponsored and kept live for at least 12 months.',
  },
];

export default function Advertise() {
  const s = {
    page: { maxWidth: 720, margin: '0 auto', padding: '2rem 1rem', fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif", color: '#1a1a2e', lineHeight: 1.7 },
    h1: { fontSize: '2rem', fontWeight: 800, marginBottom: 8 },
    date: { fontSize: 13, color: '#9ca3af', marginBottom: 32 },
    h2: { fontSize: '1.25rem', fontWeight: 700, marginTop: 32, marginBottom: 8 },
    p: { marginBottom: 16, fontSize: 15 },
    ul: { marginBottom: 16, paddingLeft: 24, fontSize: 15 },
    li: { marginBottom: 8 },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 16, margin: '16px 0 24px' },
    card: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 10, padding: 20 },
    cardName: { fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#6b7280', margin: 0 },
    cardPrice: { fontSize: 24, fontWeight: 800, color: '#1a1a2e', margin: '4px 0 0' },
    cardDetail: { fontSize: 14, color: '#374151', lineHeight: 1.6, margin: '12px 0 0' },
    link: { color: '#e63946' },
    code: { background: '#f3f4f6', padding: '1px 5px', borderRadius: 4, fontSize: '0.92em', fontFamily: 'Menlo, Monaco, Consolas, monospace' },
  };

  return (
    <Layout city="sg">
      <div style={s.page}>
        <h1 style={s.h1}>Advertise and Partner with ExpatAutoAdviser</h1>
        <p style={s.date}>Last updated: {UPDATED}</p>

        <p style={s.p}>
          ExpatAutoAdviser publishes practical guides for expats buying, leasing and owning a car in
          Singapore and Hong Kong: COE and First Registration Tax, insurance, licence conversion,
          running costs and selling up when a posting ends. Our readers are working out whether to
          get a car, which one, and how to pay for it. If your business serves them, there are three
          ways to work with us.
        </p>

        <h2 style={s.h2}>Rates</h2>
        <div style={s.grid}>
          {RATES.map((r) => (
            <div key={r.name} style={s.card}>
              <p style={s.cardName}>{r.name}</p>
              <p style={s.cardPrice}>{r.price}</p>
              <p style={s.cardDetail}>{r.detail}</p>
            </div>
          ))}
        </div>
        <p style={s.p}>
          Prices are one-off, and three or more placements are 15% off. We invoice from
          NewMediaWorld Pte. Ltd. and payment is due before anything is published. Paid placements
          go live within 3 to 5 working days of payment and include one round of edits. If we
          decline a piece before it is published, we refund in full.
        </p>

        <h2 style={s.h2}>Referral and affiliate partnerships</h2>
        <p style={s.p}>
          If you run a referral or affiliate programme for a product our readers genuinely need, we
          are happy to discuss a commission arrangement instead of a fee. We only link to a partner
          where it is the right answer for the reader, and we name our commercial partners on
          our{' '}
          <Link to="/affiliate-disclosure" style={s.link}>disclosure page</Link>.
        </p>

        <h2 style={s.h2}>How sponsored content works here</h2>
        <ul style={s.ul}>
          <li style={s.li}>
            Every paid article or link is labelled as sponsored on the page, and every paid link is
            marked <code style={s.code}>rel="sponsored"</code>. We do not sell unlabelled links, and
            we do not exchange links. Link text should read naturally: no keyword-stuffed anchors.
          </li>
          <li style={s.li}>
            It has to be useful to an expat buying or owning a car in Singapore or Hong Kong.
            Factual claims need a source we can check. We edit for accuracy, clarity and our house
            style, and we may decline anything without giving a reason.
          </li>
          <li style={s.li}>
            Sponsored content never changes what our own guides say, and it never appears inside
            our comparisons, calculators or recommendations.
          </li>
        </ul>

        <h2 style={s.h2}>What we do not accept as paid placements</h2>
        <ul style={s.ul}>
          <li style={s.li}>Investments, trading, cryptocurrency, loans, mortgages, credit or insurance products</li>
          <li style={s.li}>Medical, health or supplement claims</li>
          <li style={s.li}>Gambling, adult content, or anything unlawful in the UK, Singapore or Hong Kong</li>
          <li style={s.li}>Political, religious or campaigning content</li>
        </ul>
        <p style={s.p}>
          Financial and insurance providers can still discuss a referral partnership with us. We
          just do not publish their paid promotions.
        </p>

        <h2 style={s.h2}>Get in touch</h2>
        <p style={s.p}>
          Email{' '}
          <a href="mailto:partnerships@expatautoadviser.com" style={s.link}>partnerships@expatautoadviser.com</a>{' '}
          with your website, what you would like to place, and the page or topic you have in mind.
        </p>
        <p style={s.p}>
          NewMediaWorld Pte. Ltd. (UEN 202615263H), 7A Chancery Hill Lane, Singapore 309629.
        </p>
      </div>
    </Layout>
  );
}
