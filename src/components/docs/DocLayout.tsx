import { ReactNode } from "react";
import { TableOfContents, TocSectionItem } from "./TableOfContents";

interface DocLayoutProps {
  tocItems: TocSectionItem[];
  activeId: string;
  onTocClick?: (id: string) => void;
  topBar?: ReactNode;
  children: ReactNode;
}

export const DocLayout = ({
  tocItems,
  activeId,
  onTocClick,
  topBar,
  children,
}: DocLayoutProps) => {
  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {topBar && <div className="mb-6">{topBar}</div>}

      {/* Mobile Collapsible Sidebar */}
      {tocItems.length > 0 && (
        <TableOfContents
          items={tocItems}
          activeId={activeId}
          onItemClick={onTocClick}
          variant="mobile"
        />
      )}

      <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 items-start">
        {/* Desktop Sticky Sidebar */}
        {tocItems.length > 0 && (
          <aside
            aria-label="On this page"
            className="hidden lg:block sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2"
          >
            <TableOfContents
              items={tocItems}
              activeId={activeId}
              onItemClick={onTocClick}
              variant="desktop"
            />
          </aside>
        )}

        {/* Main Documentation Article */}
        <main className="min-w-0">
          <article className="max-w-3xl text-base leading-7 text-foreground/90">
            {children}
          </article>
        </main>
      </div>
    </div>
  );
};
