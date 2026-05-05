import wikiData from "@/data/wiki.json";
import { DocsGrid } from "./DocsGrid";

export function Docs() {
  const { sections, wikiUrl } = wikiData;

  return (
    <section id="docs" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <DocsGrid sections={sections} wikiUrl={wikiUrl} />
      </div>
    </section>
  );
}
