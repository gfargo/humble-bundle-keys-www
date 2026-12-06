interface WikiItem {
  label: string;
  slug: string;
  href: string;
  description: string;
}

interface WikiSection {
  title: string;
  items: WikiItem[];
}

/** The wiki's own contents, grouped by its sections, separated by space only. */
export function DocsLinks({ sections }: { sections: WikiSection[] }) {
  return (
    <div className="flex flex-col gap-11">
      {sections.map((section) => (
        <div key={section.title} data-reveal className="grid gap-x-6 gap-y-1 md:grid-cols-[11rem_1fr]">
          <h3 className="text-muted md:pt-[3px]">{section.title}</h3>
          <ul className="flex flex-col gap-3">
            {section.items.map((item) => (
              <li key={item.slug}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="docs_link_click"
                  data-event-section={section.title}
                  data-event-page={item.label}
                  className="group grid grid-cols-[1fr_auto] gap-x-4"
                >
                  <span>
                    <span className="font-medium underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent">
                      {item.label}
                    </span>
                    <span className="block text-muted">{item.description}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
                  >
                    &rarr;
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
