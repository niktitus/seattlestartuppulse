import { useEffect, useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import Seo from '@/components/seo/Seo';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  checklists, schedule, reframes, searchTips, breaks, nationalResources, waResources, type Resource,
} from '@/data/layoffPlaybook';

const STORAGE_KEY = 'layoff-playbook-checklist';
const COFFEE_URL = 'https://calendly.com/niktitus/coffee-chat-';
const PRETTY_OP_URL = 'https://www.prettyoperational.com/';

const sections = [
  { id: 'triage', label: 'Part 1: Triage' },
  { id: 'rhythm', label: 'Part 2: Build your operating rhythm' },
  { id: 'search', label: 'Part 3: Run the search differently' },
  { id: 'track', label: 'Part 4: Track it like an operator' },
  { id: 'help', label: 'Part 5: Get help' },
];

function readChecked(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
const linkCls = 'text-primary underline underline-offset-2 break-all';

function Toc({ onPick }: { onPick?: () => void }) {
  return (
    <ul className="space-y-1.5 text-sm">
      {sections.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} onClick={onPick} className="text-muted-foreground hover:text-primary transition-colors">
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function ResourceGrid({ items }: { items: Resource[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((r) => (
        <div key={r.title} className="flex flex-col rounded-lg border border-border bg-card p-4">
          <p className="font-semibold text-foreground">{r.title}</p>
          <p className="mt-1 flex-1 text-sm text-muted-foreground">
            {r.text}
            {r.phone && <> · <a href={`tel:${r.phone}`} className="text-primary">{r.phone}</a></>}
          </p>
          <Button asChild size="sm" variant="outline" className="mt-3 self-start">
            <a href={r.url} {...ext}>Visit site <ExternalLink className="ml-1 h-3.5 w-3.5" /></a>
          </Button>
        </div>
      ))}
    </div>
  );
}

export default function LayoffPlaybookPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => setChecked(readChecked()), []);

  const save = (next: Record<string, boolean>) => {
    setChecked(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* storage blocked */ }
  };
  const toggle = (key: string) => save({ ...checked, [key]: !checked[key] });
  const reset = (listId: string) => {
    const next = { ...checked };
    Object.keys(next).forEach((k) => { if (k.startsWith(`${listId}:`)) delete next[k]; });
    save(next);
  };

  return (
    <AppLayout activeTab="resources">
      <Seo
        title="How to Operationalize a Layoff"
        description="A practical playbook for getting through a layoff: first-24-hours triage, a daily job-search rhythm, search tactics, KPIs and help resources for Seattle and Washington."
        path="/layoff-playbook"
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block">
          <nav className="sticky top-28" aria-label="Table of contents">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">On this page</p>
            <Toc />
          </nav>
        </aside>

        <article className="mx-auto w-full max-w-3xl space-y-12">
          <header className="space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-foreground">How to Operationalize a Layoff</h1>
            <p className="text-xs text-muted-foreground">Last updated: December 2026</p>
            <p className="text-lg font-semibold text-foreground">Getting a job takes a completely different skill set from doing the job.</p>
            <p className="text-muted-foreground">Losing a role is hard, especially heading into the holidays. But the people who come through it best treat it the way an operator treats any big project: they triage, build a system, set a rhythm and track what's working.</p>
            <p className="text-muted-foreground">This playbook pulls together what I've learned from my own time between roles and from hundreds of coffee chats with job seekers. Use what helps and ignore the rest.</p>
            <p className="text-sm font-medium text-foreground">— <a href="https://www.linkedin.com/in/niktitus/" {...ext} className="font-semibold text-primary underline underline-offset-2">Nicole Titus</a></p>

            <Collapsible open={tocOpen} onOpenChange={setTocOpen} className="lg:hidden rounded-lg border border-border">
              <CollapsibleTrigger className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium">
                Jump to <ChevronDown className={`h-4 w-4 transition-transform ${tocOpen ? 'rotate-180' : ''}`} />
              </CollapsibleTrigger>
              <CollapsibleContent className="px-4 pb-4"><Toc onPick={() => setTocOpen(false)} /></CollapsibleContent>
            </Collapsible>
          </header>

          <section id="triage" className="scroll-mt-28 space-y-8">
            <h2 className="text-2xl font-bold text-foreground">Part 1: Triage</h2>
            {checklists.map((list) => (
              <div key={list.id} className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">{list.title}</h3>
                <ul className="space-y-2">
                  {list.items.map((item) => {
                    const key = `${list.id}:${item.id}`;
                    return (
                      <li key={key}>
                        <label className="flex cursor-pointer gap-3 rounded-lg border border-border bg-card p-3 sm:p-4">
                          <Checkbox checked={!!checked[key]} onCheckedChange={() => toggle(key)} className="mt-0.5" />
                          <span className={`text-sm ${checked[key] ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                            <strong>{item.title}</strong> {item.body}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <button onClick={() => reset(list.id)} className="text-xs text-muted-foreground underline hover:text-primary">Reset checklist</button>
              </div>
            ))}
          </section>

          <section id="rhythm" className="scroll-mt-28 space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Part 2: Build your operating rhythm</h2>
            <p className="text-muted-foreground">Unemployment isn't downtime, and it isn't a gap to explain away. Treat it as a strategic operations role where you are both the CEO and the product. A steady schedule keeps your momentum up, opens more than one income path and protects your mental health.</p>
            <p className="text-muted-foreground">Here's the schedule that worked for me. I work East Coast hours from Seattle, so shift the times to fit your life. It's a framework, not a checklist.</p>
            <h3 className="text-lg font-semibold text-foreground">A day in the life</h3>
            <ol className="relative ml-2 space-y-4 border-l-2 border-border pl-6">
              {schedule.map((b) => (
                <li key={b.time} className="relative">
                  <span className="absolute -left-[31px] top-4 h-3 w-3 rounded-full border-2 border-background bg-primary" />
                  <div className="rounded-lg border border-border bg-card p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">{b.time}</p>
                    <p className="mt-1 font-semibold text-foreground">{b.title}</p>
                    {b.text && <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>}
                    {b.bullets && (
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                        {b.bullets.map((x) => <li key={x}>{x}</li>)}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="text-lg font-semibold text-foreground">Reframes that help</h3>
            <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground">
              {reframes.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </section>

          <section id="search" className="scroll-mt-28 space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Part 3: Run the search differently</h2>
            <p className="text-muted-foreground">The job market rewards people who make it easy to help them. Here's how.</p>
            <div className="space-y-4">
              {searchTips.map((t) => (
                <p key={t.title} className="text-muted-foreground">
                  <strong className="text-foreground">{t.title}</strong> {t.text}
                  {t.link && <> <a href={t.link} {...ext} className={linkCls}>{t.link}</a></>}
                </p>
              ))}
            </div>
          </section>

          <section id="track" className="scroll-mt-28 space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Part 4: Track it like an operator</h2>
            <p className="text-muted-foreground">Set KPIs for your search the same way you would for any project. Track applications, conversations, follow-ups, intros and interviews, celebrate the wins and adjust what isn't working.</p>
            <p className="text-muted-foreground">Free template: <a href="https://nicoletitus.notion.site/unemploymentsuccesstracker" {...ext} className={linkCls}>Unemployment Success Tracker (Notion)</a></p>
            <h3 className="pt-2 text-lg font-semibold text-foreground">Where the system breaks</h3>
            <Accordion type="multiple" className="rounded-lg border border-border px-4">
              {breaks.map((b, i) => (
                <AccordionItem key={b.title} value={`b${i}`} className={i === breaks.length - 1 ? 'border-b-0' : ''}>
                  <AccordionTrigger className="text-left text-sm">{b.title}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{b.text}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <section id="help" className="scroll-mt-28 space-y-5">
            <h2 className="text-2xl font-bold text-foreground">Part 5: Get help</h2>
            <p className="text-muted-foreground">You're not alone, and asking for help is smart, not weak. Act quickly, because many programs have deadlines or waiting periods. Keep records of every application, conversation and piece of assistance you receive.</p>
            <p className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm font-semibold text-foreground">Never pay a fee to apply for unemployment or assistance programs. That's a common scam.</p>
            <h3 className="text-lg font-semibold text-foreground">National resources</h3>
            <ResourceGrid items={nationalResources} />
            <h3 className="text-lg font-semibold text-foreground">Washington State resources</h3>
            <ResourceGrid items={waResources} />
            <h3 className="text-lg font-semibold text-foreground">Talk to me</h3>
            <p className="text-muted-foreground">I'm happy to help you think through your search, peer-edit your résumé or point you to resources. <a href={COFFEE_URL} {...ext} className="text-primary underline underline-offset-2">Book a coffee chat</a></p>
            <p className="text-muted-foreground">In 2027, I'll be hosting more sessions to help job seekers through Pretty Operational. <a href={PRETTY_OP_URL} {...ext} className="text-primary underline underline-offset-2">Save your spot</a>.</p>
            <p className="font-medium text-foreground">You never know where your next opportunity will come from. Keep showing up.</p>
            <p className="text-foreground">— <a href="https://www.linkedin.com/in/niktitus/" {...ext} className="font-semibold text-primary underline underline-offset-2">Nicole Titus</a></p>
          </section>

          <footer className="border-t border-border pt-6 text-xs text-muted-foreground">
            This page shares general information, not legal, financial or medical advice. Programs and rules change, so confirm details with the official source.
          </footer>
        </article>
      </div>
    </AppLayout>
  );
}
