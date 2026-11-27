import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "../data";
import Logo from "./Logo";

export default function Footer() {
  // NAP below matches the public listing exactly [VERIFIED: local.yahoo.com]
  return (
    <footer id="contact" className="border-t border-line bg-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo className="h-20 sm:h-24" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-fog">
            Premium mobile auto detailing across Metro Atlanta. Careful, multi-step work — never a
            rushed wash. We come to you, and we confirm scope &amp; price before we start.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>
                {BUSINESS.name}
                <br />
                {BUSINESS.address}
              </span>
            </li>
            <li>
              <a
                href={BUSINESS.phoneHref}
                data-track="call-click"
                className="flex items-center gap-2.5 transition hover:text-brand"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand" /> {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${BUSINESS.email}`}
                data-track="email-click"
                className="flex items-center gap-2.5 break-all transition hover:text-brand"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand" /> {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>
                {BUSINESS.hours}
                <br />
                <span className="text-fog">Appointments: {BUSINESS.scheduling}</span>
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
            {[
              ["Services", "#services"],
              ["Results", "#results"],
              ["Why us", "#why-us"],
              ["Process", "#process"],
              ["Reviews", "#reviews"],
              ["FAQ", "#faq"],
              ["Get a free quote", "#quote"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition hover:text-brand">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-fog sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name} · {BUSINESS.address} · {BUSINESS.phoneDisplay}
          </p>
          <p>
            Mobile auto detailing · Metro Atlanta ·{" "}
            <a href={BUSINESS.url} className="underline-offset-4 hover:text-brand hover:underline">
              sonshinedetailingatl.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
