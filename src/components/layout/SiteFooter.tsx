import { Link } from 'react-router-dom';
import { MapPin, Phone, AlertCircle } from 'lucide-react';
import { BRANCHES } from '../../data/branches';
import { MapleMark } from '../brand/MapleMark';

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[#C59B5F]/40 bg-[#1F161A] text-[#F7EBF0]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-4">
          <div className="flex items-center gap-2.5">
            <MapleMark variant="dark" className="h-9 w-9 shrink-0" />
            <div>
              <p className="font-display text-lg text-[#FFFFFF]">Maple Party</p>
              <p className="text-xs font-medium text-[#E5D2DA]">
                Party Décor Rentals &amp; Custom Name Boards
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E5D2DA]">
            Twenty-seven curated rental props, custom Heart, Round &amp; Square Name
            Revealing Boards, and styled event setups across North Kerala. All items
            are quoted as <strong className="text-[#FFFFFF]">Price on Request</strong>{' '}
            until branch confirmation.
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#C59B5F]">
            Storefront
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="text-[#F7EBF0] transition-colors hover:text-[#C59B5F]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/catalog" className="text-[#F7EBF0] transition-colors hover:text-[#C59B5F]">
                Rental Catalog (27 Props)
              </Link>
            </li>
            <li>
              <Link to="/custom-boards" className="text-[#F7EBF0] transition-colors hover:text-[#C59B5F]">
                Custom Name Boards
              </Link>
            </li>
            <li>
              <Link to="/showcase" className="text-[#F7EBF0] transition-colors hover:text-[#C59B5F]">
                Styled Showcase
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-[#F7EBF0] transition-colors hover:text-[#C59B5F]">
                About &amp; Branches
              </Link>
            </li>
          </ul>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:col-span-5">
          {BRANCHES.map((branch) => (
            <div
              key={branch.id}
              className="rounded-xl border border-[#C59B5F]/25 bg-[#FFFFFF]/[0.04] p-4 text-sm"
            >
              <p className="font-display text-base text-[#FFFFFF]">{branch.name}</p>
              <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-[#E5D2DA]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B5F]" aria-hidden="true" />
                <span>{branch.addressLine}</span>
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#F7EBF0]">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#C59B5F]" aria-hidden="true" />
                <a
                  href={`tel:${branch.phoneDisplay.replace(/\s+/g, '')}`}
                  className="tabular-nums underline decoration-[#C59B5F] hover:text-[#FFFFFF]"
                >
                  {branch.phoneDisplay}
                </a>
              </p>
              {!branch.phoneVerified ? (
                <p className="mt-2.5 flex items-start gap-1.5 border-t border-[#C59B5F]/20 pt-2 text-[11px] leading-snug text-[#E5D2DA]">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B5F]" aria-hidden="true" />
                  <span>Catalog number pending client verification; inquiries coordinate via Kannur.</span>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#C59B5F]/25 bg-[#1F161A] px-4 py-4 text-center text-xs text-[#E5D2DA]">
        Maple Party · Kannur (Near GMall) &amp; Taliparamba (Chinmaya Road, Manna) · Quote
        Requests confirmed directly over WhatsApp
      </div>
    </footer>
  );
}
