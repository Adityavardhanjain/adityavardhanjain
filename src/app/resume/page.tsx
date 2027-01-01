import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { Fragment } from 'react';
import { parseResumeTex, type InlineNode, type SectionBlock } from '@/lib/parseResumeTex';
import ResumeToolbar from '@/components/ResumeToolbar';

export const metadata: Metadata = {
  title: 'Resume — Adityavardhan Jain',
  description:
    'One-page resume of Adityavardhan Jain, Data Analytics Apprentice at Google (gTech Ads CX), rendered directly from LaTeX source.',
  alternates: { canonical: '/resume' },
  robots: { index: false, follow: true },
};

function RenderInline({ nodes }: { nodes: InlineNode[] }) {
  return (
    <>
      {nodes.map((node, idx) => {
        if (node.type === 'text') {
          return <Fragment key={idx}>{node.value}</Fragment>;
        }
        if (node.type === 'pipe') {
          return (
            <span key={idx} className="tex-pipe" aria-hidden="true">
              |
            </span>
          );
        }
        if (node.type === 'bold') {
          return (
            <strong key={idx}>
              <RenderInline nodes={node.children} />
            </strong>
          );
        }
        if (node.type === 'italic') {
          return (
            <em key={idx}>
              <RenderInline nodes={node.children} />
            </em>
          );
        }
        if (node.type === 'underline') {
          return (
            <span key={idx} className="tex-underline">
              <RenderInline nodes={node.children} />
            </span>
          );
        }
        if (node.type === 'link') {
          const external = node.url.startsWith('http');
          return (
            <a
              key={idx}
              href={node.url}
              className="tex-link"
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
            >
              <RenderInline nodes={node.children} />
            </a>
          );
        }
        return null;
      })}
    </>
  );
}

function RenderBlock({ block }: { block: SectionBlock }) {
  if (block.type === 'role') {
    return (
      <div className="tex-role">
        <div className="tex-role__left">
          <strong>
            <RenderInline nodes={block.title} />
          </strong>
          <span className="tex-pipe" aria-hidden="true">
            |
          </span>
          <em>
            <RenderInline nodes={block.org} />
          </em>
          {block.location.length > 0 && (
            <>
              {', '}
              <RenderInline nodes={block.location} />
            </>
          )}
        </div>
        <div className="tex-role__dates">
          <RenderInline nodes={block.dates} />
        </div>
      </div>
    );
  }

  if (block.type === 'project') {
    return (
      <div className="tex-role tex-project">
        <div className="tex-role__left">
          <RenderInline nodes={block.heading} />
        </div>
        {block.dates.length > 0 && (
          <div className="tex-role__dates">
            <RenderInline nodes={block.dates} />
          </div>
        )}
      </div>
    );
  }

  if (block.type === 'list') {
    return (
      <ul className="tex-list">
        {block.items.map((item, idx) => (
          <li key={idx}>
            <RenderInline nodes={item} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p className="tex-para">
      <RenderInline nodes={block.content} />
    </p>
  );
}

export default async function ResumePage() {
  const texPath = join(process.cwd(), 'resume/main.tex');
  const rawTex = await readFile(texPath, 'utf8');
  const resume = parseResumeTex(rawTex);

  return (
    <div className="resume-shell">
      <ResumeToolbar rawTex={resume.rawTex} />

      <main className="resume-stage" aria-label="One-page typeset resume">
        <article className="tex-sheet">
          <header className="tex-header">
            <h1 className="tex-name">{resume.name}</h1>
            {resume.contactRows.map((row, rIdx) => (
              <div className="tex-contact-row" key={rIdx}>
                {row.map((part, pIdx) => (
                  <Fragment key={pIdx}>
                    {pIdx > 0 && (
                      <span className="tex-pipe" aria-hidden="true">
                        |
                      </span>
                    )}
                    <span className="tex-contact-item">
                      <RenderInline nodes={part} />
                    </span>
                  </Fragment>
                ))}
              </div>
            ))}
          </header>

          {resume.sections.map((section) => (
            <section className="tex-section" key={section.title}>
              <h2 className="tex-section__title">{section.title}</h2>
              <div className="tex-section__body">
                {section.blocks.map((block, bIdx) => (
                  <RenderBlock block={block} key={bIdx} />
                ))}
              </div>
            </section>
          ))}
        </article>
      </main>
    </div>
  );
}
