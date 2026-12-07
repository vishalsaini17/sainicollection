import { revalidateTag } from "next/cache.js"; // explicit .js so the Payload CLI (plain Node ESM) can resolve it
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from "payload";

/**
 * The website reads CMS data through `'use cache'` functions tagged with the
 * collection/global slug (see src/lib/cms.ts). When an editor saves, expire
 * that tag so the next visit shows the change.
 *
 * Outside a Next.js request (the seed script, CLI) revalidateTag throws;
 * that's harmless there, so it's ignored.
 */
function expire(tag: string, context: Record<string, unknown>) {
  if (context.disableRevalidate) return;
  try {
    revalidateTag(tag, { expire: 0 });
  } catch {
    // not running inside Next.js
  }
}

export const revalidateCollection = (slug: string) => {
  const afterChange: CollectionAfterChangeHook = ({ doc, req }) => {
    expire(slug, req.context);
    return doc;
  };
  const afterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
    expire(slug, req.context);
    return doc;
  };
  return { afterChange: [afterChange], afterDelete: [afterDelete] };
};

export const revalidateGlobal = (slug: string) => {
  const afterChange: GlobalAfterChangeHook = ({ doc, req }) => {
    expire(slug, req.context);
    return doc;
  };
  return { afterChange: [afterChange] };
};
