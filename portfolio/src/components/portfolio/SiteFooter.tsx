import { copy, site } from "@/content/profile.content";

// Last thing on the page. Sits below the content and rail grid, so a rail that runs past the contact section never leaves empty space under it.
export function SiteFooter() {
  return (
    <footer className="relative z-10 mx-auto max-w-[1600px] px-4 pb-8 sm:px-8">
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-muted-line/15 pt-6 font-mono text-[13px] text-muted-line">
        <span>
          {site.name}, {new Date().getFullYear()}
        </span>
        <span>{copy.contact.footer}</span>
      </div>
    </footer>
  );
}
