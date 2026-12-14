import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import InnerPageHero from '@/components/sections/InnerPageHero';
import TypingPillBadge from '@/components/ui/TypingPillBadge';
import FadeIn from '@/components/animation/FadeIn';
import { getSeoMetadata } from '@/lib/seo';
import { ShieldCheck, Mail, Phone, MapPin, ArrowRight, CheckCircle2, Lock, FileText } from 'lucide-react';

export async function generateMetadata() {
  return getSeoMetadata('/privacy-policy', {
    title: 'Privacy Policy & Terms | KPN Promoters',
    description:
      'Privacy Policy, DND/NDNC communication consent, and Terms & Conditions for KPN Promoters.',
    keywords: 'KPN Promoters privacy policy, terms and conditions, DND NDNC consent',
  });
}

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full overflow-hidden bg-white text-slate-900">
      <Navbar variant="hero" />

      <InnerPageHero
        breadcrumbAtTop={true}
        tagline="LEGAL & COMPLIANCE"
        title="Privacy Policy & Terms"
        subtitle="Transparent Data Protection & Communication Consent Standards at KPN Promoters"
        breadcrumb="Home / Privacy Policy"
        image="/images/projects/project_5.jpg"
      />

      {/* Main Content Section matching KPN Inner Page Theme */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-12 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
          {/* Centered Section Header */}
          <div className="mb-14 lg:mb-20 mx-auto max-w-4xl text-center">
            <FadeIn direction="up" className="flex flex-col items-center">
              <div className="mb-4 flex justify-center">
                <TypingPillBadge text="PRIVACY & TERMS" />
              </div>
              <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#29247c] sm:text-4xl lg:text-[44px] xl:text-5xl text-center">
                Your trust &amp; privacy matter to us
              </h2>
            </FadeIn>
          </div>

          {/* Two-Column Layout matching Careers / Associate Pages */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Left Sticky Card: Branded Dark Indigo Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <FadeIn direction="right">
                <div className="relative overflow-hidden rounded-[36px] bg-slate-900 text-white p-8 sm:p-10 shadow-xl min-h-[460px] flex flex-col justify-between">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#29247c]/95 via-[#29247c] to-slate-950" />

                  <div className="relative z-10">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f12131] text-white shadow-lg shadow-red-500/30">
                      <ShieldCheck className="h-7 w-7" />
                    </div>
                  </div>

                  <div className="relative z-10 mt-8 space-y-4">
                    <h3 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl leading-tight">
                      Questions or <br />
                      Opt-Out?
                    </h3>
                    <p className="text-sm font-medium leading-relaxed text-slate-300">
                      If you wish to update your contact preferences or request removal of your enquiry data, reach out to our team directly.
                    </p>
                    <div className="space-y-2 pt-2 text-sm font-bold text-slate-200">
                      <a
                        href="mailto:kpnsalesteam@gmail.com"
                        className="flex items-center gap-2.5 text-[#f12131] hover:text-red-400 transition-colors break-all"
                      >
                        <Mail className="h-4 w-4 shrink-0" />
                        <span>kpnsalesteam@gmail.com</span>
                      </a>
                      <a
                        href="tel:+917338834233"
                        className="flex items-center gap-2.5 hover:text-white transition-colors"
                      >
                        <Phone className="h-4 w-4 text-[#f12131] shrink-0" />
                        <span>+91 73388 34233</span>
                      </a>
                      <div className="flex items-center gap-2.5 text-slate-300">
                        <MapPin className="h-4 w-4 text-[#f12131] shrink-0" />
                        <span>Chennai, Tamil Nadu</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-8">
                    <Link
                      href="/contact-us"
                      className="group inline-flex items-center gap-3 rounded-full bg-white pl-7 pr-2 py-2 text-sm font-extrabold text-slate-900 shadow-md transition-all duration-300 hover:bg-slate-100 hover:shadow-xl hover:scale-105"
                    >
                      <span>Contact Us</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f12131] text-white transition-transform duration-300 group-hover:rotate-45">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Column: Structured Policy Cards */}
            <div className="lg:col-span-8 space-y-6">
              <FadeIn direction="left">
                <div className="space-y-6">
                  {/* Primary Compliance Statement */}
                  <div className="rounded-[32px] border border-slate-100 bg-[#f8f9fc] p-7 sm:p-9 shadow-xs space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#29247c] text-white">
                        <FileText className="h-5 w-5" />
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#29247c]">
                        Information Collection &amp; Communication Consent
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-700 font-medium">
                      When you voluntarily send us electronic mail / fill up the form, we will keep a record of this information so that we can respond to you. We only collect information from you when you register on our site or fill out a form. Also, when filling out a form on our site, you may be asked to enter your: name, e-mail address or phone number. You may, however, visit our site anonymously. In case you have submitted your personal information and contact details, we reserve the rights to Call, SMS, Email or WhatsApp about our products and offers, even if your number has DND activated on it.
                    </p>
                  </div>

                  {/* Section 1 */}
                  <div className="rounded-[32px] border border-slate-100 bg-white p-7 sm:p-9 shadow-xs space-y-3">
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#29247c]">
                      1. Authorization for Calls, SMS, Email &amp; WhatsApp (DND / NDNC Override)
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                      By submitting an enquiry, site visit request, brochure download, or callback form on{' '}
                      <strong className="text-[#29247c]">kpnpromoters.in</strong>, you explicitly authorize{' '}
                      <strong>KPN Promoters Pvt Ltd</strong> and its authorized representatives to contact you with project updates, pricing, site visit confirmations, and promotional notifications via{' '}
                      <strong>Email, SMS, WhatsApp, and Voice Call</strong>. This authorization overrides any registration on the National Do Not Call (NDNC) / Do Not Disturb (DND) registry.
                    </p>
                  </div>

                  {/* Section 2 */}
                  <div className="rounded-[32px] border border-slate-100 bg-white p-7 sm:p-9 shadow-xs space-y-4">
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#29247c]">
                      2. How We Use Your Information
                    </h3>
                    <ul className="space-y-3 text-sm sm:text-base text-slate-600">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-[#f12131] shrink-0 mt-0.5" />
                        <span>To respond promptly to your property enquiries, unit availability checks, and brochure requests.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-[#f12131] shrink-0 mt-0.5" />
                        <span>To schedule guided site visits and share project locations, legal documentation, and DTCP/RERA details.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-[#f12131] shrink-0 mt-0.5" />
                        <span>To notify you about new project launches, special offers, and investment opportunities.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Section 3 & 4 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-[32px] border border-slate-100 bg-white p-7 shadow-xs space-y-3">
                      <div className="flex items-center gap-2.5">
                        <Lock className="h-5 w-5 text-[#f12131]" />
                        <h3 className="text-lg font-extrabold text-[#29247c]">
                          3. Data Protection
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600">
                        We do not sell, trade, or rent your personal contact details to unrelated third parties. Your data is stored securely and used solely by KPN Promoters and authorized representatives to assist you.
                      </p>
                    </div>

                    <div className="rounded-[32px] border border-slate-100 bg-white p-7 shadow-xs space-y-3">
                      <div className="flex items-center gap-2.5">
                        <ShieldCheck className="h-5 w-5 text-[#f12131]" />
                        <h3 className="text-lg font-extrabold text-[#29247c]">
                          4. Terms &amp; Conditions
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600">
                        All plot dimensions, pricing, and availability displayed on this website are subject to official allotment terms and documentation at the KPN Promoters office until formal booking is completed.
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
