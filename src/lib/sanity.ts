import { createClient, type SanityClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import type {
  ImageUrlBuilder,
  SanityImageSource,
} from "@sanity/image-url";

const FALLBACK_PROJECT_ID = "89f4mopw";
const FALLBACK_DATASET = "production";

const envProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const envDataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

if (!envProjectId || !envDataset) {
  if (process.env.NODE_ENV === "development") {
    console.warn(
      "[sanity] NEXT_PUBLIC_SANITY_PROJECT_ID / NEXT_PUBLIC_SANITY_DATASET not set — using hardcoded fallback for dev.",
    );
  } else {
    console.error(
      "[sanity] Missing NEXT_PUBLIC_SANITY_PROJECT_ID / NEXT_PUBLIC_SANITY_DATASET in production — set them on the deploy host.",
    );
  }
}

export const projectId = envProjectId || FALLBACK_PROJECT_ID;
export const dataset = envDataset || FALLBACK_DATASET;
export const apiVersion = "2024-01-01";

export const client: SanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});

const builder = imageUrlBuilder({ projectId, dataset });

export function urlFor(source: SanityImageSource): ImageUrlBuilder {
  return builder.image(source);
}
