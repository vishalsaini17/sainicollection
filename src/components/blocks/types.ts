import type { Page } from "@/payload-types";

/** Any section of a page, as stored in the Pages collection. */
export type PageBlock = NonNullable<Page["layout"]>[number];

/** The props of one block type, e.g. BlockOf<"hero">. */
export type BlockOf<T extends PageBlock["blockType"]> = Extract<PageBlock, { blockType: T }>;

export type Background = "white" | "muted" | "dark";
