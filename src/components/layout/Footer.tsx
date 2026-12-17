import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { LogoHorizontal } from "@/components/ui/Logo";
import { YouTubeIcon } from "@/components/ui/SocialIcons";
import { footerNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="focus-ring rounded text-sm text-white/70 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="h-1 bg-gradient-to-r from-orange via-gold to-red" aria-hidden="true" />
      <div className="container-page grid grid-cols-2 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="col-span-2">
          <LogoHorizontal tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Car scanning, E.C.M. repair, E.C.U programming, key coding, air bag programming, sensor
            testing and wiring checking — with hands-on training.
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-white/70">
            {siteConfig.phones.map((p) => (
              <li key={p.tel} className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <a href={`tel:${p.tel}`} className="focus-ring rounded hover:text-white">
                  {p.display}
                </a>
              </li>
            ))}
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer noopener" className="hover:text-white">
                {siteConfig.address.oneLine}
              </a>
            </li>
          </ul>
        </div>

        <FooterColumn title="Company" links={footerNav.company} />
        <FooterColumn title="Services" links={footerNav.services} />
        <FooterColumn title="Resources" links={footerNav.resources} />
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center gap-4 py-6 sm:flex-row sm:justify-between">
          <p className="text-xs text-white/60">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href={siteConfig.social.youtube}
            target="_blank"
            rel="noreferrer noopener"
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/75 transition-colors hover:border-gold hover:text-gold"
          >
            <YouTubeIcon className="h-4 w-4" aria-hidden="true" />
            {siteConfig.youtubeHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
