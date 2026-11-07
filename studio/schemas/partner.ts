import { defineType, defineField } from "sanity";

export const partner = defineType({
  name: "partner",
  title: "Partner",
  type: "document",
  fields: [
    defineField({
      name: "organizationName",
      title: "Nome organizzazione",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Categoria",
      type: "string",
      options: {
        list: [
          { title: "Pubblica Amministrazione", value: "Pubblica Amministrazione" },
          { title: "Sport", value: "Sport" },
          { title: "Azienda", value: "Azienda" },
          { title: "Trasporti", value: "Trasporti" },
          { title: "Condominio", value: "Condominio" },
          { title: "Altro", value: "Altro" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "sector",
      title: "Settore",
      type: "string",
      description:
        "Sottotitolo distintivo del partner (es. 'Grande distribuzione', 'Farmaceutico', 'Industriale — Cantieristica navale'). Usato nel marquee homepage e nelle card partner.",
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: "status",
      title: "Stato",
      type: "string",
      options: {
        list: [
          { title: "Attivo", value: "Attivo" },
          { title: "In arrivo", value: "In arrivo" },
        ],
        layout: "radio",
      },
      initialValue: "Attivo",
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "testimonial",
      title: "Testimonial",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "displayLocations",
      title: "Dove mostrarlo",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Homepage", value: "homepage" },
          { title: "Chi siamo", value: "chi-siamo" },
        ],
        layout: "tags",
      },
      initialValue: ["homepage", "chi-siamo"],
    }),
    defineField({
      name: "order",
      title: "Order (sorting manuale)",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Order manuale",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "organizationName",
      sector: "sector",
      status: "status",
      media: "logo",
    },
    prepare({ title, sector, status, media }) {
      return { title, subtitle: `${sector ?? "—"} · ${status ?? "Attivo"}`, media };
    },
  },
});
