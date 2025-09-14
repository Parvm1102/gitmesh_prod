import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface Sponsor {
  name: string;
  logoUrl: string;
  websiteUrl: string;
  alt: string;
}

interface Tier {
  name: string;
  sponsors: Sponsor[];
  gridCols: string;
}

const sponsorTiersData: Tier[] = [
  {
    name: 'Supporters',
    gridCols: 'md:grid-cols-4',
    sponsors: [
      { name: 'Linux Foundation', logoUrl: '/logo01.png', websiteUrl: 'https://www.linuxfoundation.org', alt: "The Linux Foundation supports 1,000+ open-source projects and millions of developers worldwide. Trusted by top tech giants, it’s the backbone of the open-source revolution." },
      { name: 'LF Decentralized Trust', logoUrl: '/logo02.png', websiteUrl: 'https://www.lfdecentralizedtrust.org', alt: "The Linux Foundation’s Decentralized Trust empowers 100+ projects to build secure, open digital identities and blockchain solutions. Driving the future of trust, it enables scalable, transparent ecosystems for global innovation." },
      { name: 'AIFAQ Hyperledger Labs', logoUrl: '/logo03.png', websiteUrl: 'https://aifaq.pro', alt: "AIFAQ by Hyperledger Labs powers open-source conversational AI, helping developers and users find context-specific answers instantly. As a cutting-edge prototype, it simplifies access to knowledge, fueling smarter, faster open-source collaboration." },
      // Composio ommited as per asset availability rules
    ]
  }
];

const CtaButton = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group inline-flex items-center justify-center gap-3 px-5 py-3 bg-accent text-black font-medium font-sans rounded-full border border-black hover:-translate-y-0.5 transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary"
  >
    {children}
    <div className="bg-white rounded-full p-1 flex items-center justify-center">
      <ArrowRight className="w-4 h-4 text-black transition-transform duration-300 group-hover:translate-x-1" />
    </div>
  </a>
);

const SponsorTierCard = ({ tier }: { tier: Tier }) => {
  return (
    <div className="relative">
      <div className="absolute left-4 -top-3 bg-white text-black px-3 py-1 rounded-md text-[11px] font-bold tracking-widest uppercase z-10 leading-none">
        {tier.name}
      </div>
      <div className={`grid grid-cols-1 ${tier.name === 'PLATINUM' ? 'md:grid-cols-3' : tier.gridCols} bg-white rounded-lg border border-gray-200/50 shadow-sm divide-y md:divide-y-0 md:divide-x divide-gray-200/50`}>
        {tier.sponsors.map((sponsor) => (
          <a
            key={sponsor.name}
            href={sponsor.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={sponsor.alt}
            className="flex items-center justify-center p-6 md:p-8 aspect-[2/1] hover:bg-gray-50 transition-colors"
          >
            <Image
              src={sponsor.logoUrl}
              alt={`${sponsor.name} logo`}
              width={200}
              height={80}
              className="object-contain max-h-12 w-auto"
            />
          </a>
        ))}
      </div>
    </div>
  );
};


export default function SponsorTiers() {
  return (
    <section id="sponsors" className="bg-primary py-20">
      <div className="container mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div className="max-w-xl">
                <h2 className="font-display text-5xl font-bold text-white mb-6">
                  Project Supporters
                </h2>
                <p className="text-primary-foreground/90 text-base leading-relaxed mb-8">
GitMesh is an AI-powered Git collaboration network delivering contextual code guidance, conversational onboarding, and automated task delegation.
Supported by the Linux Foundation, LF Decentralized Trust, AIFAQ Hyperledger Labs who are leaders in open source and blockchain innovation.
We help maintainers reduce burnout and scale projects faster, smarter, and more securely.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <CtaButton href="https://www.linkedin.com/company/gitmesh">
                    Connect with Us
                  </CtaButton>
                  <CtaButton href="https://ko-fi.com/gitmesh">
                    Sponsor Us
                  </CtaButton>
                </div>
            </div>
            {/* The illustration is omitted as the asset is not provided */}
        </div>

        <div className="space-y-20">
          {sponsorTiersData.map((tier) => (
            <SponsorTierCard key={tier.name} tier={tier} />
          ))}
        </div>
      </div>
    </section>
  );
}