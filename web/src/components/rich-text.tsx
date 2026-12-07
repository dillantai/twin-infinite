import { PortableText, type PortableTextComponents } from "next-sanity";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc pl-5">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal pl-5">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    underline: ({ children }) => <u>{children}</u>,
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "";
      if (!href) return <>{children}</>;
      const external = href.startsWith("http://") || href.startsWith("https://");
      return (
        <a
          href={href}
          rel={external ? "noreferrer noopener" : undefined}
          target={external ? "_blank" : undefined}
          className="text-(--link-accent)"
        >
          {children}
        </a>
      );
    },
  },
};

type RichTextValue = Parameters<typeof PortableText>[0]["value"];

export function hasRichText(value: RichTextValue | null | undefined) {
  return Array.isArray(value) && value.length > 0;
}

export function RichText({ value }: { value: RichTextValue | null | undefined }) {
  if (!hasRichText(value)) return null;
  return (
    <div className="flex flex-col gap-stack">
      <PortableText value={value} components={components} />
    </div>
  );
}
