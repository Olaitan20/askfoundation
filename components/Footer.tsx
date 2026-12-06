import { Instagram, Linkedin, Mail, MapPin, Phone, Youtube, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { navLinks, site, socials } from "@/lib/content";
import { LogoMark } from "./ui/Logo";

const socialIcons: Record<string, LucideIcon> = {
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line px-4 pb-10 pt-16 sm:px-6">
      <div className="mx-auto grid max-w-[1080px] gap-12 md:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div className="max-w-xs">
          <div className="flex items-center gap-2.5 text-[17px] font-semibold text-ink">
            <LogoMark />
            <span>Foundation</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Funding education, health, food and community — led by the people who live there.
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-[13px] font-semibold">Explore</h3>
          <ul className="mt-3 space-y-2.5 text-sm text-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-[13px] font-semibold">Contact</h3>
          <ul className="mt-3 space-y-2.5 text-sm text-muted">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-ink">
                <Mail size={15} strokeWidth={1.8} aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-ink"
              >
                <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
                {site.phone}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
              {site.address}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[13px] font-semibold">Follow</h3>
          <ul className="mt-3 flex gap-2">
            {socials.map((s) => {
              const Icon = socialIcons[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full bg-chip text-ink transition duration-300 hover:-translate-y-0.5 hover:bg-line"
                  >
                    <Icon size={18} strokeWidth={1.8} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1080px] flex-col gap-2 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:justify-between">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p>Made with care for every community we serve.</p>
      </div>
    </footer>
  );
}
