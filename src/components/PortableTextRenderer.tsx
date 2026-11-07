import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type {
  PortableTextBlock,
  PortableTextMarkComponentProps,
  PortableTextTypeComponentProps,
} from "@portabletext/react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/lib/sanity";

type LinkValue = { _type: "link"; href?: string; blank?: boolean };

type CalloutValue = {
  _type: "callout";
  variant?: "info" | "quote" | "warning";
  text?: string;
};

type InlineImageValue = {
  _type: "image";
  asset?: { _ref: string };
  alt?: string;
  caption?: string;
};

const calloutClasses: Record<NonNullable<CalloutValue["variant"]>, string> = {
  info: "border-[#E5E5E5] bg-bianco-sezione text-testo-chiaro",
  quote:
    "border-l-[3px] border-l-[#6B0020] border-y-0 border-r-0 bg-bianco-sezione italic text-[#6E6E73]",
  warning: "border-[#E5C5C5] bg-[#FCF5F5] text-[#6B0020]",
};

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="font-barlow font-semibold text-[28px] text-testo-chiaro leading-[1.2] tracking-[-0.02em] mt-12 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-barlow font-semibold text-[22px] text-testo-chiaro leading-[1.2] mt-8 mb-3">
        {children}
      </h3>
    ),
    normal: ({ children }) => (
      <p className="font-barlow text-[17px] text-testo-chiaro leading-[1.8] mb-5">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-[3px] border-[#6B0020] pl-6 italic text-[#6E6E73] font-barlow text-[17px] leading-[1.7] my-8">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="font-barlow text-[17px] text-testo-chiaro leading-[1.7] list-disc pl-6 space-y-2 mb-6">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="font-barlow text-[17px] text-testo-chiaro leading-[1.7] list-decimal pl-6 space-y-2 mb-6">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ value, children }: PortableTextMarkComponentProps<LinkValue>) => {
      const href = value?.href ?? "";
      const blank = value?.blank === true;
      const className =
        "text-[#6B0020] underline underline-offset-4 hover:text-[#A50C25] transition-colors";

      if (href.startsWith("/") && !blank) {
        return (
          <Link href={href} className={className}>
            {children}
          </Link>
        );
      }
      return (
        <a
          href={href}
          className={className}
          {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    callout: ({ value }: PortableTextTypeComponentProps<CalloutValue>) => {
      const variant: NonNullable<CalloutValue["variant"]> = value?.variant ?? "info";
      const text = value?.text ?? "";
      return (
        <div
          className={`my-8 p-6 rounded-sm border ${calloutClasses[variant]}`}
        >
          <p className="font-barlow text-[17px] leading-[1.7]">{text}</p>
        </div>
      );
    },
    image: ({ value }: PortableTextTypeComponentProps<InlineImageValue>) => {
      if (!value?.asset) return null;
      const src = urlFor(value).width(1440).fit("max").url();
      const alt = value.alt ?? "";
      return (
        <figure className="my-8">
          <div className="relative aspect-[16/9] bg-[#F5F5F7] rounded-sm overflow-hidden">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover"
              unoptimized
            />
          </div>
          {value.caption && (
            <figcaption className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73] text-center mt-3">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

interface Props {
  value: PortableTextBlock[] | undefined;
}

export default function PortableTextRenderer({ value }: Props) {
  if (!value || !Array.isArray(value) || value.length === 0) return null;
  return <PortableText value={value} components={components} />;
}
