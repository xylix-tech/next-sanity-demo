import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

// Create Sanity client
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-09-27",
  useCdn: process.env.NODE_ENV === "production",
});

// Create image URL builder
const builder = imageUrlBuilder(client);

export function urlFor(source) {
  return builder.image(source);
}
