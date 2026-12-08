import { LinkJSXConverter, RichText } from "@payloadcms/richtext-lexical/react";
import type { BlockOf } from "./types";

/** Rich text (headings, paragraphs, lists, links), e.g. legal pages. */
export function ContentBlock({ block }: { block: BlockOf<"content"> }) {
  return (
    <section className="container-page py-16 sm:py-20">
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
}
