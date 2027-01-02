import Link from "next/link";
import type { ReactNode } from "react";

// Small, safe formatter for text written in Admin (pages and project descriptions). Supports headings (#), bullet lists (-),
// **bold**, *italic* and [links](url). It builds React elements, so HTML in the text is never executed.

const INLINE_RE = /\*\*(.+?)\*\*|\*([^*\n]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
const SAFE_URL_RE = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;
const LINK_CLASS = "text-amber-700 underline hover:text-amber-800 break-words";

// Leftover ** without a partner is a typing mistake; visitors should not see it.
function plain(text: string): string {
  return text.replaceAll("**", "");
}

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_RE)) {
    const [raw, bold, italic, label, url] = m;
    if (m.index > last) out.push(plain(text.slice(last, m.index)));
    const key = m.index;
    if (bold) out.push(<strong key={key} className="font-semibold text-[#0a192f]">{inline(bold)}</strong>);
    else if (italic) out.push(<em key={key}>{inline(italic)}</em>);
    else if (!SAFE_URL_RE.test(url)) out.push(label);
    else if (url.startsWith("/")) out.push(<Link key={key} href={url} className={LINK_CLASS}>{label}</Link>);
    else out.push(<a key={key} href={url} className={LINK_CLASS}>{label}</a>);
    last = m.index + raw.length;
  }
  if (last < text.length) out.push(plain(text.slice(last)));
  return out;
}

/** `title`: a first heading with the same text is skipped, because the page already shows it. */
export function Markdown({ content, title }: { content: string; title?: string }) {
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let items: string[] = [];

  const flush = () => {
    if (paragraph.length) {
      blocks.push(<p key={blocks.length} className="whitespace-pre-line">{inline(paragraph.join("\n"))}</p>);
      paragraph = [];
    }
    if (items.length) {
      blocks.push(
        <ul key={blocks.length} className="list-disc pl-5 space-y-1.5">
          {items.map((item, i) => <li key={i}>{inline(item)}</li>)}
        </ul>
      );
      items = [];
    }
  };

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    const bullet = /^[-*]\s+(.+)$/.exec(line);
    if (!line) {
      flush();
    } else if (heading) {
      flush();
      if (blocks.length === 0 && heading[2].trim().toLowerCase() === title?.trim().toLowerCase()) continue;
      blocks.push(
        <h2 key={blocks.length} className="text-lg font-bold text-[#0a192f] pt-3">{inline(heading[2])}</h2>
      );
    } else if (bullet) {
      if (paragraph.length) flush();
      items.push(bullet[1]);
    } else {
      if (items.length) flush();
      paragraph.push(line);
    }
  }
  flush();

  return <div className="space-y-4">{blocks}</div>;
}
