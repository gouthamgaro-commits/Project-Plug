import { ChevronRight, CircleAlert, Cloud, CodeXml, Download, ExternalLink, FileText, Images, Laptop, MonitorPlay, Package, Pencil } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "@/components/CopyButton";
import DemoVideo from "@/components/DemoVideo";
import Gallery from "@/components/Gallery";
import { Commands, DocGrid } from "@/components/ProjectFiles";
import { requireAdmin } from "@/lib/admin";
import { getProjectBySlug, getReadiness } from "@/lib/data";
import { CODESPACES_URL, codeOnGitHub, docLinks, RUN_GUIDES } from "@/lib/library";

export const metadata: Metadata = { title: "Files" };

const URL_RE = /(https?:\/\/[^\s,()]+)/;

/** Text with its web addresses made clickable (a full stop or colon after an address isn't part of it). */
function Linked({ text }: { text: string }) {
  return (
    <>
      {text.split(URL_RE).map((part, i) => {
        if (i % 2 === 0) return part;
        const url = part.replace(/[.:;]+$/, "");
        return (
          <span key={i}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {url}
            </a>
            {part.slice(url.length)}
          </span>
        );
      })}
    </>
  );
}

export default async function LibraryProject({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) notFound();
  const r = await getReadiness(p.id);
  const docs = docLinks(r.filesUrl, p.slug);
  const setup = docs.find((d) => d.file === "Setup-Guide.pdf");
  const guide = RUN_GUIDES[p.slug];

  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/admin/library">Files</Link>
        <ChevronRight size={14} aria-hidden />
        <span>{p.title}</span>
      </nav>

      <header className="stack-sm">
        <h1 style={{ fontSize: 28 }}>{p.title}</h1>
        <p className="muted">{p.summary}</p>
        <div className="chips">
          {p.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <div className="row" style={{ gap: 8 }}>
          {r.readyAt ? <span className="badge tone-green">Ready to deliver</span> : <span className="badge tone-amber">Not marked ready</span>}
          {p.active ? <span className="badge tone-blue">In the store</span> : <span className="badge tone-gray">Hidden from the store</span>}
          <Link href={`/projects/${p.slug}`} className="btn btn-ghost btn-sm" target="_blank">
            <ExternalLink size={15} aria-hidden /> Store page
          </Link>
          <Link href={`/admin/projects/${p.id}`} className="btn btn-ghost btn-sm">
            <Pencil size={15} aria-hidden /> Edit project
          </Link>
        </div>
      </header>

      <section className="card card-pad stack" aria-labelledby="code-title">
        <h2 className="card-title" id="code-title">
          <Package size={19} aria-hidden /> The code
        </h2>
        {r.filesUrl ? (
          <>
            <p className="small muted">Everything a student gets, in one zip: the source code, the tests and every document.</p>
            <div className="lib-actions">
              <a href={r.filesUrl} className="btn btn-primary">
                <Download size={17} aria-hidden /> Download the code (.zip)
              </a>
              <CopyButton text={r.filesUrl} label="Copy the download link" className="btn" />
              <a href={codeOnGitHub(p.slug)} className="btn" target="_blank" rel="noopener noreferrer">
                <CodeXml size={17} aria-hidden /> See the code on GitHub
              </a>
            </div>
            <p className="tiny muted">
              The download link is private: anyone who has it can download this project. GitHub shows the code only to you, when you&apos;re
              signed in.
            </p>
          </>
        ) : (
          <>
            <p className="notice warn">
              <CircleAlert size={18} aria-hidden />
              <span>
                No files link yet. Add it on <Link href={`/admin/projects/${p.id}`}>the project&apos;s page</Link>, under Ready-made files.
              </span>
            </p>
            <div>
              <a href={codeOnGitHub(p.slug)} className="btn" target="_blank" rel="noopener noreferrer">
                <CodeXml size={17} aria-hidden /> See the code on GitHub
              </a>
            </div>
          </>
        )}
        {r.note && <p className="small" style={{ whiteSpace: "pre-line" }}>{r.note}</p>}
      </section>

      <section className="card card-pad stack" aria-labelledby="docs-title">
        <h2 className="card-title" id="docs-title">
          <FileText size={19} aria-hidden /> Documents (PDF)
        </h2>
        {docs.length ? (
          <>
            <DocGrid docs={docs} />
            <p className="tiny muted">
              The same documents are in the zip&apos;s docs folder as Word and PowerPoint files, for changing names, college details or
              anything else.
            </p>
          </>
        ) : (
          <p className="small muted">The PDFs appear here once the project&apos;s files link points to its zip on the downloads site.</p>
        )}
      </section>

      {p.demoUrl && (
        <section className="card card-pad stack" aria-labelledby="demo-title">
          <h2 className="card-title" id="demo-title">
            <MonitorPlay size={19} aria-hidden /> Demo video
          </h2>
          <div style={{ maxWidth: 760 }}>
            <DemoVideo url={p.demoUrl} title={p.title} />
          </div>
        </section>
      )}

      {guide && (
        <section className="card card-pad stack" aria-labelledby="run-title">
          <h2 className="card-title" id="run-title">
            <Laptop size={19} aria-hidden /> Run it on your computer
          </h2>
          <ol className="run-steps">
            <li>
              <b>Install</b> {guide.needs}.
            </li>
            <li>
              <b>Download the code</b> (above) and unzip it. Everything is in a folder called <span className="mono">{p.slug}</span>.
              {guide.commands && " Open a terminal in that folder."}
            </li>
            {guide.steps?.map((s) => (
              <li key={s}>
                <Linked text={s} />
              </li>
            ))}
            {guide.commands && (
              <li>
                <p>
                  <b>Type these</b>, one at a time{guide.windows ? " (on a Mac or Linux)" : ""}:
                </p>
                <Commands lines={guide.commands} />
                {guide.windows && (
                  <details className="more">
                    <summary>On Windows</summary>
                    <Commands lines={guide.windows} />
                  </details>
                )}
              </li>
            )}
            <li>
              <Linked text={guide.open} />
            </li>
            {guide.signIn && (
              <li>
                <b>Demo sign-in:</b> {guide.signIn}
              </li>
            )}
          </ol>
          {setup && (
            <p className="small muted">
              Stuck? The{" "}
              <a href={setup.href} target="_blank" rel="noopener noreferrer">
                setup guide
              </a>{" "}
              has every step in detail, with fixes for common problems.
            </p>
          )}
        </section>
      )}

      {guide?.cloud && guide.commands && (
        <section className="card card-pad stack" aria-labelledby="cloud-title">
          <h2 className="card-title" id="cloud-title">
            <Cloud size={19} aria-hidden /> Or run it in the cloud, with nothing to install
          </h2>
          <p className="small">
            GitHub Codespaces opens your private project library on a computer in your browser, with the usual programming tools already
            installed. Personal GitHub accounts include free hours every month.
          </p>
          <ol className="run-steps">
            <li>
              <a href={CODESPACES_URL} className="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">
                <Cloud size={15} aria-hidden /> Open a codespace
              </a>{" "}
              Sign in to GitHub with the account that owns the library if it asks, then create the codespace (or resume the one you made
              before). The first start takes a minute or two.
            </li>
            <li>
              <p>When it has loaded, type these in the terminal at the bottom of the screen:</p>
              {guide.cloudNote && <p className="small muted">{guide.cloudNote}</p>}
              <Commands lines={[`cd ${p.slug}`, ...guide.commands]} />
            </li>
            <li>
              When the app starts, a message pops up with <b>Open in Browser</b>: press it (or find the port in the Ports tab, next to the
              terminal).
            </li>
            <li>Done? Press Ctrl+C in the terminal and close the tab. An unused codespace stops by itself after a while.</li>
          </ol>
        </section>
      )}

      {p.gallery.length > 0 && (
        <section className={`card card-pad stack cat-${p.category}`} aria-labelledby="shots-title">
          <h2 className="card-title" id="shots-title">
            <Images size={19} aria-hidden /> Screenshots
          </h2>
          <Gallery images={p.gallery} title={p.title} />
        </section>
      )}
    </>
  );
}
