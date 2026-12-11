import { getSeoMetadata } from '@/lib/seo';
import AssociatePageTemplate from '@/components/templates/AssociatePageTemplate';
import InnerPageHero from '@/components/sections/InnerPageHero';
import Navbar from '@/components/layout/Navbar';

export async function generateMetadata() {
  return getSeoMetadata('/channel-partners', {
    title: 'Channel Partners | KPN Promoters',
    description: 'Collaborate with KPN Promoters as a channel partner for high-demand residential plots in Chennai.',
    keywords: 'real estate channel partner chennai, kpn promoters partner',
  });
}

export default function ChannelPartnersPage() {
  return (
    <>
      <div className="relative">
        <Navbar variant="hero" />
      </div>
      <InnerPageHero
        breadcrumbAtTop={true}
        tagline="PARTNER NETWORK"
        title="Channel Partners"
        subtitle="Collaborate with Chennai's Most Trusted Real Estate Developer"
        breadcrumb="Home / Partners / Channel Partners"
        description="Join a network of trusted partners bringing innovative solutions to more markets. Let's achieve success together."
        image="/images/banners/channel_partners_banner.jpg"
      />

      <AssociatePageTemplate
        title="Channel Partners"
        email="kpnsalesteam@gmail.com"
        phone="+91 73580 38425 / +91 73580 38421"
      />

    </>
  );
}