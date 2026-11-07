import { defineType, defineField } from "sanity";

export const courseEvent = defineType({
  name: "courseEvent",
  title: "Course event",
  type: "document",
  fields: [
    defineField({
      name: "courseName",
      title: "Nome corso",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "startDate",
      title: "Data inizio",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "Data fine",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "timeSchedule",
      title: "Orario",
      type: "string",
      description: 'es. "9:00 - 17:00"',
    }),
    defineField({
      name: "venue",
      title: "Sede",
      type: "object",
      fields: [
        defineField({ name: "city", title: "Città", type: "string" }),
        defineField({ name: "address", title: "Indirizzo", type: "string" }),
        defineField({
          name: "mapsLink",
          title: "Link Google Maps",
          type: "url",
          validation: (Rule) =>
            Rule.uri({ allowRelative: false, scheme: ["http", "https"] }),
        }),
      ],
    }),
    defineField({
      name: "availableSeats",
      title: "Posti disponibili",
      type: "number",
      validation: (Rule) => Rule.integer().positive(),
    }),
    defineField({
      name: "status",
      title: "Stato",
      type: "string",
      options: {
        list: [
          { title: "Aperto", value: "Aperto" },
          { title: "In esaurimento", value: "In esaurimento" },
          { title: "Sold out", value: "Sold out" },
          { title: "Concluso", value: "Concluso" },
        ],
        layout: "radio",
      },
      initialValue: "Aperto",
    }),
    defineField({
      name: "description",
      title: "Descrizione",
      type: "text",
      rows: 4,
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
      title: "Data inizio (più vicina prima)",
      name: "startDateAsc",
      by: [{ field: "startDate", direction: "asc" }],
    },
    {
      title: "Order manuale",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "courseName", date: "startDate", status: "status" },
    prepare({ title, date, status }) {
      const d = date ? new Date(date).toLocaleDateString("it-IT") : "—";
      return { title, subtitle: `${d} · ${status ?? "Aperto"}` };
    },
  },
});
