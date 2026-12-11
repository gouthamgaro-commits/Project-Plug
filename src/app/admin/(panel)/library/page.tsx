import { Download, FolderOpen, ImageOff, Info, ListChecks } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { listProjects, listReadiness } from "@/lib/data";
import { docLinks, RUN_GUIDES } from "@/lib/library";

export const metadata: Metadata = { title: "Files" };

/** Every ready-made project in one place: its code, PDFs, demo video and how to run it. */
export default async function AdminLibrary() {
  await requireAdmin();
  const [all, readiness] = await Promise.all([listProjects({ includeHidden: true, limit: 500 }), listReadiness()]);
  const projects = all
    .filter((p) => readiness.get(p.id)?.readyAt || readiness.get(p.id)?.filesUrl || RUN_GUIDES[p.slug])
    .sort((a, b) => a.title.localeCompare(b.title));
  const withFiles = projects.filter((p) => readiness.get(p.id)?.filesUrl).length;

  return (
    <>
      <div className="stack-xs">
        <h1 style={{ fontSize: 28 }}>Files</h1>
        <p className="muted small">
          {projects.length} ready-made projects{withFiles < projects.length ? `, ${withFiles} with their files` : ""}. Open one to download its
          code, read its PDFs (report, slides, abstract, viva questions and setup guide), watch its demo and see how to run it.
        </p>
      </div>
      <p className="notice info">
        <Info size={18} aria-hidden />
        <span>
          Only you can see this page. The download links are private: anyone who has one can download that project, so the store only shows a
          student their own project&apos;s link, once the order is paid in full.
        </span>
      </p>

      {projects.length ? (
        <div className="lib-grid">
          {projects.map((p) => {
            const r = readiness.get(p.id);
            const shot = p.gallery[0];
            const setup = docLinks(r?.filesUrl ?? "", p.slug).find((d) => d.file === "Setup-Guide.pdf");
            const href = `/admin/library/${p.slug}`;
            return (
              <article key={p.id} className="card lib-card">
                <Link href={href} className="lib-thumb" tabIndex={-1} aria-hidden>
                  {shot ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={shot.thumb || shot.src} alt="" loading="lazy" />
                  ) : (
                    <ImageOff size={28} aria-hidden />
                  )}
                </Link>
                <div className="lib-body">
                  <div className="stack-xs">
                    <h2>
                      <Link href={href}>{p.title}</Link>
                    </h2>
                    <div className="chips">
                      {p.tech.slice(0, 4).map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="row" style={{ gap: 6 }}>
                    {r?.readyAt ? <span className="badge tone-green">Ready to deliver</span> : <span className="badge tone-amber">Not marked ready</span>}
                    {!p.active && <span className="badge tone-gray">Hidden from the store</span>}
                  </div>
                  <div className="lib-actions">
                    <Link href={href} className="btn btn-primary btn-sm">
                      <FolderOpen size={15} aria-hidden /> Open
                    </Link>
                    {r?.filesUrl && (
                      <a href={r.filesUrl} className="btn btn-sm">
                        <Download size={15} aria-hidden /> Code (.zip)
                      </a>
                    )}
                    {setup && (
                      <a href={setup.href} className="btn btn-sm" target="_blank" rel="noopener noreferrer">
                        <ListChecks size={15} aria-hidden /> Setup guide
                      </a>
                    )}
                  </div>
                  {!r?.filesUrl && (
                    <p className="tiny muted">
                      No files link yet: add it on <Link href={`/admin/projects/${p.id}`}>the project&apos;s page</Link>, under Ready-made files.
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="card empty">
          <FolderOpen size={30} aria-hidden />
          <p className="muted">No ready-made projects yet. Tick “Built and tested” on a project when its files are finished.</p>
        </div>
      )}
    </>
  );
}
