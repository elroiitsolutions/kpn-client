import { getSeoMetadata } from '@/lib/seo';
import InnerPageHero from '@/components/sections/InnerPageHero';
import Navbar from '@/components/layout/Navbar';
import AssociatePageTemplate from '@/components/templates/AssociatePageTemplate';

export async function generateMetadata() {
  return getSeoMetadata('/industrial', {
    title: 'Industrial & Warehousing | KPN Promoters',
    description: 'Industrial land, warehousing, and manufacturing corridors engineered for operational excellence.',
    keywords: 'industrial land chennai, warehousing plots, kpn promoters industrial',
  });
}

export default function IndustrialPage() {
  return (
    <>
      <div className="relative">
        <Navbar variant="hero" />
      </div>
      <InnerPageHero
        breadcrumbAtTop={true}
        tagline="INDUSTRIAL CORRIDORS"
        title="Industrial"
        subtitle="Warehousing & Manufacturing Spaces Engineered for Operational Excellence"
        breadcrumb="Home / Partners / Industrial"
        description="State-of-the-art industrial layouts, warehousing infrastructure, and manufacturing spaces designed for operational excellence."
        image="/images/banners/industrial_banner.jpg"
      />

      <AssociatePageTemplate title="Industrial" />

    </>
  );
}