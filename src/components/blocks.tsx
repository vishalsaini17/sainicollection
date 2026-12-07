import { LinkJSXConverter, RichText } from "@payloadcms/richtext-lexical/react";
import type { Page } from "@/payload-types";
import { CtaBanner, IconBadge, PageHero, SectionHeading } from "./ui";

type Blocks = NonNullable<Page["layout"]>;

/** Renders the "Page sections" an editor stacked on a page in the Pages collection. */
export function RenderBlocks({ blocks }: { blocks: Blocks }) {
  return blocks.map((block) => {
    switch (block.blockType) {
      case "hero":
        return <PageHero key={block.id} heading={block} />;

      case "content":
        return (
          <section key={block.id} className="container-page py-16 sm:py-20">
            <RichText
              data={block.body}
              className="rich-text mx-auto max-w-3xl"
              converters={({ defaultConverters }) => ({
                ...defaultConverters,
                // Links to another CMS page point at its URL
                ...LinkJSXConverter({
                  internalDocToHref: ({ linkNode }) => {
                    const doc = linkNode.fields.doc?.value;
                    return typeof doc === "object" && doc && "slug" in doc ? `/${doc.slug}` : "/";
                  },
                }),
              })}
            />
          </section>
        );

      case "features":
        return (
          <section key={block.id} className="bg-surface py-24">
            <div className="container-page">
              <SectionHeading heading={block.heading} />
              <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {block.items?.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-line bg-white p-7">
                    <IconBadge name={item.icon} />
                    <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                    {item.body && <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.body}</p>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case "cta":
        return <CtaBanner key={block.id} override={block} />;

      default:
        return null;
    }
  });
}
