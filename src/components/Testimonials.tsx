import { client, urlFor } from "@/lib/sanity";
import { QUERY_PARTNERS_BY_LOCATION } from "@/lib/queries";
import TestimonialsMarquee, { type MarqueePartner } from "./TestimonialsMarquee";

interface SanityPartner {
  _id: string;
  organizationName: string;
  sector: string;
  category?: string;
  status?: string;
  logo?: { asset?: { _ref: string }; alt?: string };
  testimonial?: string;
  displayLocations?: string[];
  order?: number;
}

function toMarqueePartner(p: SanityPartner): MarqueePartner {
  const hasLogo = Boolean(p.logo?.asset?._ref);
  return {
    id: p._id,
    organizationName: p.organizationName,
    sector: p.sector,
    status: p.status,
    logoUrl: hasLogo ? urlFor(p.logo!).height(112).fit("max").url() : undefined,
    logoAlt: p.logo?.alt ?? `Logo ${p.organizationName}`,
    testimonial: p.testimonial,
  };
}

export default async function Testimonials() {
  const raw = await client.fetch<SanityPartner[]>(QUERY_PARTNERS_BY_LOCATION, {
    location: "homepage",
  });
  const partners = raw.map(toMarqueePartner);

  if (partners.length === 0) return null;

  return <TestimonialsMarquee partners={partners} />;
}
