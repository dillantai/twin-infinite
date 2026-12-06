import "server-only";

import {cookies, draftMode} from "next/headers";
import {
  defineLive,
  resolvePerspectiveFromCookies,
  resolveVariantFromCookies,
  type LivePerspective,
  type StrictDefinedFetchType,
} from "next-sanity/live";

import {client} from "@/sanity/lib/client";
import {token} from "@/sanity/lib/token";

export const {sanityFetch, SanityLive} = defineLive({
  client,
  serverToken: token,
  browserToken: token,
  strict: true,
});

export const cachedSanity: StrictDefinedFetchType = async (options) => {
  "use cache";
  return sanityFetch(options);
};

export interface DynamicFetchOptions {
  perspective: LivePerspective;
  variant?: string;
  stega: boolean;
}

export async function getDynamicFetchOptions(): Promise<DynamicFetchOptions> {
  const {isEnabled: isDraftMode} = await draftMode();
  if (!isDraftMode) {
    return {perspective: "published", stega: false};
  }

  const jar = await cookies();
  const perspective = await resolvePerspectiveFromCookies({cookies: jar});
  const variant = await resolveVariantFromCookies({cookies: jar});
  return {perspective: perspective ?? "drafts", variant, stega: true};
}
