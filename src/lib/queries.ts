import { groq } from "next-sanity";

// Reusable projection for blog post list/related items
const POST_LIST_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  category,
  excerpt,
  coverImage,
  publishedAt,
  readingTime,
  tags
`;

// Reusable projection for partner card
const PARTNER_FIELDS = `
  _id,
  organizationName,
  sector,
  category,
  status,
  logo,
  testimonial,
  displayLocations,
  order
`;

// Articoli uniti in un altro e reindirizzati (vercel.json): restano su Sanity
// ma non devono comparire in elenchi, correlati, sitemap e llms.txt.
export const MERGED_POST_SLUGS = ["defibrillatore-obbligatorio-in-azienda"];
export const NOT_MERGED = `!(slug.current in ${JSON.stringify(MERGED_POST_SLUGS)})`;

export const QUERY_ALL_POSTS = groq`
  *[_type == "blogPost" && defined(slug.current) && ${NOT_MERGED}] | order(publishedAt desc) {
    ${POST_LIST_FIELDS}
  }
`;

// Categorie effettivamente presenti tra i post pubblicati (distinct).
export const QUERY_ACTIVE_CATEGORIES = groq`
  array::unique(
    *[_type == "blogPost" && defined(slug.current) && defined(category)].category
  )
`;

export const QUERY_POST_BY_SLUG = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    _updatedAt,
    title,
    "slug": slug.current,
    category,
    excerpt,
    coverImage,
    publishedAt,
    readingTime,
    tags,
    body,
    navbarVariant,
    navbarLogo,
    seoTitle,
    seoDescription,
    ogImage
  }
`;

export const QUERY_RELATED_POSTS = groq`
  *[_type == "blogPost"
    && slug.current != $currentSlug
    && ${NOT_MERGED}
    && category == $category
  ] | order(publishedAt desc) [0...3] {
    ${POST_LIST_FIELDS}
  }
`;

// Future-only courses, soonest first. Excludes "Concluso".
export const QUERY_ALL_COURSES = groq`
  *[_type == "courseEvent"
    && status != "Concluso"
    && startDate >= now()
  ] | order(startDate asc) {
    _id,
    courseName,
    startDate,
    endDate,
    timeSchedule,
    venue,
    availableSeats,
    status,
    description,
    order
  }
`;

// Partner where $location appears in displayLocations[]
export const QUERY_PARTNERS_BY_LOCATION = groq`
  *[_type == "partner" && $location in displayLocations] | order(order asc) {
    ${PARTNER_FIELDS}
  }
`;
