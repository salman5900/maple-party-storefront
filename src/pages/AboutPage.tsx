import { useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
} from 'lucide-react';
import { Reveal } from '../components/motion/Reveal';
import { BRANCHES } from '../data/branches';
import { buildWhatsAppUrl } from '../lib/whatsapp';

const FAQS = [
  {
    q: 'How are prop rental prices and deposits confirmed?',
    a: 'All items in our online catalog are listed as Price on Request. Once you send your Party Bag Quote Request on WhatsApp, our showroom staff confirms current rates, availability for your date, and any applicable security deposit before your booking is locked.',
  },
  {
    q: 'Can I pick up props directly or request delivery and setup?',
    a: 'Both options can be requested in your Party Bag! Select Store Pickup if you want to collect items directly from Kannur or Taliparamba, or choose Delivery & Setup Inquiry so our team can confirm delivery availability for your venue.',
  },
  {
    q: 'How do custom Name Revealing Boards work?',
    a: 'Use our Custom Board Studio to pick Heart, Round, or Square shapes, add your celebrant name and optional Malayalam script, choose a floral palette, and let us know if you want a photo cameo included. We confirm crafting timeline and pricing over WhatsApp.',
  },
  {
    q: 'Why does Taliparamba note a phone verification check?',
    a: 'The Taliparamba branch phone number printed in the source catalog (99961 948 521) has 11 digits and is marked for final client verification before launch. Meanwhile, selecting Taliparamba routes your WhatsApp quote cleanly through our verified Kannur desk marked for Taliparamba coordination.',
  },
] as const;

export function AboutPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopyAddress(branchId: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(branchId);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="keepsake-rule editorial-card-shadow rounded-2xl bg-[#FFFFFF] p-6 sm:p-10">
        <h1 className="font-display text-3xl text-[#1F161A] sm:text-4xl">
          About Maple Party
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#635259]">
          We provide party décor items for rent to make every celebration unforgettable.
          From elegant backdrop arches, boho teepees, heritage cane seating, and lighting
          to milestone props and personalized Name Revealing Boards, Maple Party brings
          style and creativity together in one place for birthdays, naming ceremonies,
          engagements, weddings, and corporate gatherings across North Kerala.
        </p>
      </section>

      <section className="mt-10">
        <Reveal y={16}>
          <h2 className="font-display text-2xl text-[#1F161A] sm:text-3xl">
            Visit Our Two Showrooms
          </h2>
        </Reveal>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {BRANCHES.map((branch, index) => {
            const directWhatsApp = buildWhatsAppUrl(
              branch.id,
              `Hello Maple Party (${branch.area}), I would like to visit / inquire about party décor rentals.`
            );

            return (
              <Reveal key={branch.id} delay={index * 0.08} y={20} className="h-full">
                <div className="keepsake-rule editorial-card-shadow flex h-full flex-col justify-between rounded-2xl bg-[#FFFFFF] p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-2xl text-[#1F161A]">{branch.name}</h3>
                    <p className="mt-3 flex items-start gap-2.5 text-sm text-[#635259]">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]"
                        aria-hidden="true"
                      />
                      <span>{branch.addressLine}</span>
                    </p>
                    <p className="mt-3 flex items-center gap-2.5 text-base font-semibold text-[#1F161A]">
                      <Phone
                        className="h-4 w-4 shrink-0 text-[#C59B5F]"
                        aria-hidden="true"
                      />
                      <a
                        href={`tel:${branch.phoneDisplay.replace(/\s+/g, '')}`}
                        className="tabular-nums underline decoration-[#C59B5F] hover:text-[#4A152C]"
                      >
                        {branch.phoneDisplay}
                      </a>
                    </p>
                    <p className="mt-2 text-xs text-[#635259]">{branch.hoursNote}</p>

                    {!branch.phoneVerified ? (
                      <div className="mt-4 flex items-start gap-2 border-y border-[#C59B5F]/45 bg-[#F0DFE6] px-3 py-2.5 text-xs leading-relaxed text-[#1F161A]">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#4A152C]"
                          aria-hidden="true"
                        />
                        <span>{branch.verificationNote}</span>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <a
                      href={directWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#4A152C] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] no-underline transition-colors hover:bg-[#360E20]"
                    >
                      <span>
                        {branch.phoneVerified
                          ? 'Message on WhatsApp'
                          : 'Coordinate via Kannur WhatsApp'}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#C59B5F]" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => void handleCopyAddress(branch.id, branch.addressLine)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#4A152C] bg-transparent px-4 py-2.5 text-xs font-semibold text-[#4A152C] transition-colors hover:bg-[#F0DFE6]"
                    >
                      {copiedId === branch.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#4A152C]" aria-hidden="true" />
                          <span>Copied Address</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <Reveal y={16}>
          <h2 className="font-display text-2xl text-[#1F161A] sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </Reveal>
        <div className="mt-5 space-y-3">
          {FAQS.map((item, index) => (
            <Reveal key={item.q} delay={index * 0.05} y={14}>
              <details className="keepsake-rule editorial-card-shadow group rounded-2xl bg-[#FFFFFF] px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base text-[#1F161A] sm:text-lg">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[#C59B5F] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#635259]">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
export default AboutPage;
