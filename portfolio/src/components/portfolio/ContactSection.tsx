import {
  ArrowUpRight,
  type Icon,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";

import { contactLinks, copy, site, type ContactId } from "@/content/profile.content";
import { SectionHeading } from "./SectionHeading";

const icons: Record<ContactId, Icon> = {
  email: EnvelopeSimple,
  github: GithubLogo,
  linkedin: LinkedinLogo,
};

const links = contactLinks.map((link) => ({ ...link, Icon: icons[link.id] }));

export function ContactSection() {
  return (
    <section
      id="contact"
      data-stage="contact"
      className="flex scroll-mt-0 flex-col pt-24 pb-8 sm:pt-32"
    >
      <SectionHeading
        title={copy.contact.title}
        description={copy.contact.intro}
        systemAnchor="contact"
      />

      <div className="mt-8 sm:mt-12 grid gap-3">
        {links.map(({ label, value, href, Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className="group flex items-center gap-4 rounded-xl border border-muted-line/20 bg-surface/45 px-4 py-4 transition-[translate,border-color] duration-150 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 hover:border-orange/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ink/60 text-ink-text transition-colors group-hover:text-orange">
              <Icon size={20} weight="bold" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[13px] text-muted-line">
                {label}
              </span>
              <span className="mt-1 block text-base text-ink-text [overflow-wrap:anywhere]">
                {value}
              </span>
            </span>
            <ArrowUpRight
              size={18}
              className="shrink-0 text-muted-line transition-colors group-hover:text-orange"
            />
          </a>
        ))}
      </div>

      <footer className="mt-24 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-muted-line/15 pt-6 font-mono text-[13px] text-muted-line">
        <span>
          {site.name}, {new Date().getFullYear()}
        </span>
        <span>{copy.contact.footer}</span>
      </footer>
    </section>
  );
}
