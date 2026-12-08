import type { ComponentType } from "react";
import { CtaBanner } from "../ui";
import { AiCapabilitiesBlock } from "./ai-capabilities";
import { ArchitectureBlock } from "./architecture";
import { BlueprintsBlock } from "./blueprints";
import { CalloutBlock } from "./callout";
import { CardGridBlock } from "./card-grid";
import { CaseStudiesBlock } from "./case-studies";
import { ContactBlock } from "./contact/contact";
import { ContentBlock } from "./content";
import { FaqBlock } from "./faq";
import { HeroBlock } from "./hero";
import { ListCardsBlock } from "./list-cards";
import { LogoStripBlock } from "./logo-strip";
import { PricingBlock } from "./pricing";
import { ServicesBlock } from "./services";
import { StepsBlock } from "./steps";
import { StoryMissionBlock } from "./story-mission";
import { TestimonialsBlock } from "./testimonials";
import { TimelineBlock } from "./timeline";
import type { BlockOf, PageBlock } from "./types";

/**
 * One React component per block type in src/payload/blocks.ts. TypeScript
 * flags a missing entry here when a new block type is added to the CMS.
 */
const components: { [K in PageBlock["blockType"]]: ComponentType<{ block: BlockOf<K> }> } = {
  hero: HeroBlock,
  logoStrip: LogoStripBlock,
  aiCapabilities: AiCapabilitiesBlock,
  services: ServicesBlock,
  caseStudies: CaseStudiesBlock,
  blueprints: BlueprintsBlock,
  testimonials: TestimonialsBlock,
  steps: StepsBlock,
  cardGrid: CardGridBlock,
  listCards: ListCardsBlock,
  storyMission: StoryMissionBlock,
  timeline: TimelineBlock,
  architecture: ArchitectureBlock,
  pricing: PricingBlock,
  faq: FaqBlock,
  callout: CalloutBlock,
  content: ContentBlock,
  contact: ContactBlock,
  cta: ({ block }) => <CtaBanner override={block} />,
};

/** Renders a page's sections in the order the editor stacked them. */
export function RenderBlocks({ blocks }: { blocks: PageBlock[] }) {
  return blocks.map((block, i) => {
    const Block = components[block.blockType] as ComponentType<{ block: PageBlock }>;
    return Block ? <Block key={block.id ?? i} block={block} /> : null;
  });
}
