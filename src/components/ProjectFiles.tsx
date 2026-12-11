import { FileText, ListChecks, MessageCircleQuestion, Presentation, ScrollText } from "lucide-react";
import CopyButton from "@/components/CopyButton";
import type { DocLink } from "@/lib/library";

const DOC_ICONS: Record<string, typeof FileText> = {
  "Setup-Guide.pdf": ListChecks,
  "Project-Report.pdf": FileText,
  "Presentation.pdf": Presentation,
  "Abstract.pdf": ScrollText,
  "Viva-Questions.pdf": MessageCircleQuestion,
};

/** A ready-made project's PDFs, each opening in a new tab. */
export function DocGrid({ docs }: { docs: DocLink[] }) {
  return (
    <div className="doc-grid">
      {docs.map((d) => {
        const Icon = DOC_ICONS[d.file] ?? FileText;
        return (
          <a key={d.file} className="doc-card" href={d.href} target="_blank" rel="noopener noreferrer">
            <span className="doc-icon">
              <Icon size={20} aria-hidden />
            </span>
            <b>{d.label}</b>
            <small>{d.about}</small>
          </a>
        );
      })}
    </div>
  );
}

/** Terminal commands, one per row with its own copy button. A line starting with # is a note between them. */
export function Commands({ lines }: { lines: string[] }) {
  return (
    <ul className="cmds">
      {lines.map((line, i) => {
        if (line.startsWith("#")) {
          const note = line.replace(/^#\s*/, "");
          return (
            <li key={i} className="note">
              {note.charAt(0).toUpperCase() + note.slice(1)}
            </li>
          );
        }
        return (
          <li key={i}>
            <code>{line}</code>
            <CopyButton text={line} label="Copy" className="btn btn-sm btn-ghost" />
          </li>
        );
      })}
    </ul>
  );
}
