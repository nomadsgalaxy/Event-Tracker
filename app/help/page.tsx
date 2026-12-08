import * as React from 'react';
import type { Metadata } from 'next';
import { requireUser } from '@/lib/auth/auth';
import { ScreenHeader } from '@/components/ui/screen-header';
import { HELP_SECTIONS, type HelpBlock } from './help-content';

// /help — the staff user guide. Reachable ONLY from the user menu (USER_MENU_NAV), like /account and
// /activity. Static copy from help-content.ts rendered as one scrolling page with a contents list;
// no data reads, so nothing here needs a PII gate. Auth-gated like every other screen.

export const metadata: Metadata = { title: 'Help' };

/** Render **label** spans as bold; everything else is plain text. */
function rich(text: string): React.ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-foreground">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

function Block({ block }: { block: HelpBlock }) {
  switch (block.kind) {
    case 'h':
      return <h3 className="pt-2 text-sm font-semibold text-foreground">{block.text}</h3>;
    case 'p':
      return <p>{rich(block.text)}</p>;
    case 'steps':
      return (
        <ol className="list-decimal space-y-1.5 pl-5">
          {block.items.map((item, i) => (
            <li key={i}>{rich(item)}</li>
          ))}
        </ol>
      );
    case 'list':
      return (
        <ul className="list-disc space-y-1.5 pl-5">
          {block.items.map((item, i) => (
            <li key={i}>{rich(item)}</li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th scope="col" className="px-3 py-2 font-medium">{block.head[0]}</th>
                <th scope="col" className="px-3 py-2 font-medium">{block.head[1]}</th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([a, b], i) => (
                <tr key={i} className="border-t border-border align-top">
                  <th scope="row" className="whitespace-nowrap px-3 py-2 font-medium text-foreground">{a}</th>
                  <td className="px-3 py-2">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function HelpPage() {
  await requireUser();

  return (
    <div className="flex flex-col gap-6 px-6 py-6">
      <ScreenHeader
        eyebrow="Help"
        title="User guide"
        subtitle="How to plan a show, pack it, ship it and bring it home."
      />

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <nav aria-label="Help contents" className="shrink-0 lg:sticky lg:top-20 lg:w-56">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm lg:flex-col">
            {HELP_SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-muted-foreground hover:text-foreground hover:underline">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 max-w-3xl flex-col gap-8">
          {HELP_SECTIONS.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-24">
              <h2 id={`${s.id}-title`} className="mb-3 text-lg font-semibold tracking-tight text-foreground">
                {s.title}
              </h2>
              <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
