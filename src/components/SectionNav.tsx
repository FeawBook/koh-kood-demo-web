interface NavItem {
  id: string;
  label: string;
}

interface SectionNavProps {
  items: NavItem[];
}

/**
 * Sticky in-page navigation for the long-form history sections. Horizontally
 * scrollable on small screens, condensed inline on larger screens.
 */
export function SectionNav({ items }: SectionNavProps) {
  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-20 border-b border-sea-100 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70"
    >
      <ul className="mx-auto flex w-full max-w-5xl gap-1 overflow-x-auto px-4 py-3 text-sm font-medium text-sea-800 sm:gap-2">
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              className="inline-flex items-center rounded-full px-3 py-1.5 transition-colors hover:bg-sea-100 hover:text-sea-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-600"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
