import { defineType, defineField, defineArrayMember } from "sanity";

export const blogPost = defineType({
  name: "blogPost",
  title: "Blog Post",
  type: "document",
  groups: [
    { name: "content", title: "Contenuto", default: true },
    { name: "rendering", title: "Rendering" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Titolo",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Categoria",
      type: "string",
      group: "content",
      options: {
        list: [
          { title: "Normativa", value: "Normativa" },
          { title: "Tecnologia", value: "Tecnologia" },
          { title: "Formazione", value: "Formazione" },
          { title: "Casi di studio", value: "Casi di studio" },
          { title: "News", value: "News" },
          { title: "Guide pratiche", value: "Guide pratiche" },
          { title: "Cardioprotezione", value: "Cardioprotezione" },
          { title: "Storie", value: "Storie" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      group: "content",
      validation: (Rule) => Rule.max(200).warning("Max 200 caratteri"),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      group: "content",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "publishedAt",
      title: "Data di pubblicazione",
      type: "datetime",
      group: "content",
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "readingTime",
      title: "Tempo di lettura (minuti)",
      type: "number",
      group: "content",
      validation: (Rule) => Rule.positive().integer(),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      group: "content",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "body",
      title: "Contenuto",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (Rule) =>
                      Rule.uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
                  },
                  {
                    name: "blank",
                    type: "boolean",
                    title: "Apri in nuova scheda",
                    initialValue: false,
                  },
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt text", type: "string" }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        }),
        defineArrayMember({
          name: "callout",
          title: "Callout / Quote box",
          type: "object",
          fields: [
            defineField({
              name: "variant",
              title: "Variante",
              type: "string",
              options: {
                list: [
                  { title: "Info", value: "info" },
                  { title: "Quote", value: "quote" },
                  { title: "Warning", value: "warning" },
                ],
              },
              initialValue: "info",
            }),
            defineField({ name: "text", title: "Testo", type: "text", rows: 3 }),
          ],
          preview: {
            select: { text: "text", variant: "variant" },
            prepare({ text, variant }) {
              return { title: `Callout (${variant ?? "info"})`, subtitle: text };
            },
          },
        }),
      ],
    }),

    // Rendering
    defineField({
      name: "navbarVariant",
      title: "Navbar variant",
      type: "string",
      group: "rendering",
      options: {
        list: [
          { title: "Light (sfondo chiaro)", value: "light" },
          { title: "Dark (sfondo scuro)", value: "dark" },
        ],
        layout: "radio",
      },
      initialValue: "light",
    }),
    defineField({
      name: "navbarLogo",
      title: "Navbar logo",
      type: "string",
      group: "rendering",
      options: {
        list: [
          { title: "Logo standard (logo.png)", value: "logo.png" },
          { title: "Logo negative (logo_negative.png)", value: "logo_negative.png" },
        ],
        layout: "radio",
      },
      initialValue: "logo.png",
    }),

    // SEO
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      group: "seo",
      description: "Fallback al titolo se vuoto",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 3,
      group: "seo",
      description: "Fallback all'excerpt se vuoto",
    }),
    defineField({
      name: "ogImage",
      title: "OG image",
      type: "image",
      group: "seo",
      options: { hotspot: true },
      description: "Fallback alla cover image se vuota",
    }),
  ],
  orderings: [
    {
      title: "Pubblicazione più recente",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", category: "category", media: "coverImage" },
    prepare({ title, category, media }) {
      return { title, subtitle: category, media };
    },
  },
});
