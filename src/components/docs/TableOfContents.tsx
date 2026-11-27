import { useState } from "react";
import { ChevronDown, ChevronUp, List } from "lucide-react";

export interface TocSubItem {
  id: string;
  title: string;
}

export interface TocSectionItem {
  id: string;
  title: string;
  subsections?: TocSubItem[];
}

interface TableOfContentsProps {
  items: TocSectionItem[];
  activeId: string;
  onItemClick?: (id: string) => void;
  variant?: "desktop" | "mobile";
}

export const TableOfContents = ({
  items,
  activeId,
  onItemClick,
  variant = "desktop",
}: TableOfContentsProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    if (variant === "mobile") {
      setMobileOpen(false);
    }

    if (onItemClick) {
      onItemClick(id);
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const renderLinks = () => (
    <ul className="space-y-1.5 text-sm">
      {items.map((section) => {
        const isSectionActive = activeId === section.id;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={isSectionActive ? "location" : undefined}
              onClick={(e) => handleLinkClick(e, section.id)}
              className={`block py-1 px-2.5 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                isSectionActive
                  ? "text-primary font-semibold bg-primary/10"
                  : "text-foreground/75 hover:text-foreground hover:bg-muted/60"
              }`}
            >
              {section.title}
            </a>

            {section.subsections && section.subsections.length > 0 && (
              <ul className="mt-1 ml-3 pl-2.5 space-y-1">
                {section.subsections.map((sub) => {
                  const isSubActive = activeId === sub.id;
                  return (
                    <li key={sub.id}>
                      <a
                        href={`#${sub.id}`}
                        aria-current={isSubActive ? "location" : undefined}
                        onClick={(e) => handleLinkClick(e, sub.id)}
                        className={`block py-1 px-2 rounded-md text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                          isSubActive
                            ? "text-primary font-semibold bg-primary/10"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        }`}
                      >
                        {sub.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );

  if (variant === "mobile") {
    return (
      <div className="lg:hidden mb-8">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-toc-nav"
          className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg bg-muted/50 hover:bg-muted text-sm font-semibold text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="inline-flex items-center gap-2">
            <List className="w-4 h-4 text-primary" />
            On this page
          </span>
          {mobileOpen ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </button>

        {mobileOpen && (
          <nav
            id="mobile-toc-nav"
            aria-label="On this page"
            className="mt-2 py-2 px-1 bg-muted/25 rounded-lg max-h-72 overflow-y-auto"
          >
            {renderLinks()}
          </nav>
        )}
      </div>
    );
  }

  return (
    <nav aria-label="On this page" className="space-y-3">
      <p className="text-xs font-bold uppercase tracking-wider text-foreground px-2.5">
        On this page
      </p>
      {renderLinks()}
    </nav>
  );
};
