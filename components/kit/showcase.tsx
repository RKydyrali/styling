"use client";

import { useMemo, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  BellRing,
  CalendarDays,
  ChevronRight,
  Command,
  Database,
  Layers,
  LayoutGrid,
  Menu,
  Search,
  Sparkles,
  TableProperties,
  WandSparkles,
  X,
} from "lucide-react";

import type { KitPreset, NotificationItem, Tone } from "@/lib/kit-presets";
import { cn } from "@/lib/utils";

type ShowcaseProps = {
  kit: KitPreset;
};

const toneClassNames: Record<Tone, string> = {
  primary: "bg-[color:var(--kit-primary)] text-[color:var(--kit-primary-foreground)]",
  accent: "bg-[color:var(--kit-accent)] text-[color:var(--kit-primary-foreground)]",
  success: "bg-[color:var(--kit-success)] text-[color:var(--kit-primary-foreground)]",
  warning: "bg-[color:var(--kit-warning)] text-[color:var(--kit-primary-foreground)]",
  danger: "bg-[color:var(--kit-danger)] text-[color:var(--kit-primary-foreground)]",
};

function getThemeVars(kit: KitPreset): CSSProperties {
  return {
    "--kit-bg": kit.theme.background,
    "--kit-bg-alt": kit.theme.backgroundAlt,
    "--kit-surface": kit.theme.surface,
    "--kit-surface-alt": kit.theme.surfaceAlt,
    "--kit-surface-strong": kit.theme.surfaceStrong,
    "--kit-fg": kit.theme.foreground,
    "--kit-muted": kit.theme.muted,
    "--kit-border": kit.theme.border,
    "--kit-primary": kit.theme.primary,
    "--kit-primary-foreground": kit.theme.primaryForeground,
    "--kit-secondary": kit.theme.secondary,
    "--kit-accent": kit.theme.accent,
    "--kit-success": kit.theme.success,
    "--kit-warning": kit.theme.warning,
    "--kit-danger": kit.theme.danger,
    "--kit-focus": kit.theme.focus,
    "--kit-shadow": kit.theme.shadow,
    "--kit-shadow-strong": kit.theme.shadowStrong,
    "--kit-radius": kit.theme.radius,
    "--kit-heading-font": kit.theme.headingFont,
    "--kit-body-font": kit.theme.bodyFont,
  } as CSSProperties;
}

function patternClassName(pattern: string) {
  if (pattern === "rings") {
    return "before:absolute before:right-[-10rem] before:top-[-8rem] before:size-[26rem] before:rounded-full before:border before:border-[color:var(--kit-border)] before:content-['']";
  }
  if (pattern === "mesh") {
    return "before:absolute before:inset-x-0 before:top-0 before:h-96 before:bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] before:bg-[size:36px_36px] before:content-['']";
  }
  if (pattern === "dots") {
    return "before:absolute before:inset-0 before:bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1px)] before:bg-[size:24px_24px] before:opacity-40 before:content-['']";
  }
  if (pattern === "waves") {
    return "before:absolute before:inset-x-0 before:top-0 before:h-80 before:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.09),transparent_58%)] before:content-['']";
  }
  return "before:absolute before:inset-0 before:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] before:bg-[size:48px_48px] before:opacity-50 before:content-['']";
}

function panelClass(kit: KitPreset, extra?: string) {
  return cn(
    "border bg-[color:var(--kit-surface)] backdrop-blur-md",
    kit.theme.borderStyle === "dashed" ? "border-dashed" : "border-solid",
    extra,
  );
}

function panelStyle(kit: KitPreset, elevated = false): CSSProperties {
  return {
    borderColor: "var(--kit-border)",
    borderRadius: "var(--kit-radius)",
    backgroundColor: elevated ? "var(--kit-surface-strong)" : "var(--kit-surface)",
    boxShadow: elevated ? "var(--kit-shadow-strong)" : "var(--kit-shadow)",
  };
}

function buttonClass(variant: "primary" | "secondary" | "ghost" | "danger") {
  const shared =
    "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color:var(--kit-focus)]";
  if (variant === "primary") {
    return `${shared} bg-[color:var(--kit-primary)] text-[color:var(--kit-primary-foreground)]`;
  }
  if (variant === "secondary") {
    return `${shared} bg-[color:var(--kit-secondary)] text-[color:var(--kit-fg)]`;
  }
  if (variant === "danger") {
    return `${shared} bg-[color:var(--kit-danger)] text-[color:var(--kit-primary-foreground)]`;
  }
  return `${shared} border border-[color:var(--kit-border)] bg-transparent text-[color:var(--kit-fg)]`;
}

function SectionFrame({
  kit,
  icon,
  eyebrow,
  title,
  description,
  children,
}: {
  kit: KitPreset;
  icon: ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("flex flex-col gap-5 p-6 md:p-7", panelClass(kit))} style={panelStyle(kit)}>
      <div className="flex flex-col gap-2">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[color:var(--kit-muted)]">
          {icon}
          {eyebrow}
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-[color:var(--kit-fg)]" style={{ fontFamily: "var(--kit-heading-font)" }}>
          {title}
        </h2>
        <p className="max-w-2xl text-sm leading-6 text-[color:var(--kit-muted)]">{description}</p>
      </div>
      {children}
    </section>
  );
}

function Badge({ children, tone = "primary" }: { children: ReactNode; tone?: Tone }) {
  return <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold", toneClassNames[tone])}>{children}</span>;
}

function TokenCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[calc(var(--kit-radius)-0.45rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] p-4">
      <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--kit-muted)]">{label}</p>
      <p className="mt-2 text-base font-semibold text-[color:var(--kit-fg)]">{value}</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="text-[color:var(--kit-muted)]">{label}</span>
      {children}
    </label>
  );
}

function NotificationCard({ item }: { item: NotificationItem }) {
  return (
    <div className="flex flex-col gap-2 rounded-[calc(var(--kit-radius)-0.5rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] p-4">
      <div className="flex items-center justify-between gap-3">
        <h4 className="text-sm font-semibold text-[color:var(--kit-fg)]">{item.title}</h4>
        <Badge tone={item.tone}>{item.tone}</Badge>
      </div>
      <p className="text-sm leading-6 text-[color:var(--kit-muted)]">{item.detail}</p>
    </div>
  );
}

export function KitShowcase({ kit }: ShowcaseProps) {
  const [activeTab, setActiveTab] = useState(kit.tabs[0]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [filters, setFilters] = useState<string[]>(kit.filters.slice(0, 2));
  const [toastQueue, setToastQueue] = useState(kit.notifications.slice(0, 2));
  const themeVars = useMemo(() => getThemeVars(kit), [kit]);

  function toggleFilter(filter: string) {
    setFilters((current) =>
      current.includes(filter) ? current.filter((item) => item !== filter) : [...current, filter],
    );
  }

  function pushToast() {
    const next = kit.notifications[(toastQueue.length + 1) % kit.notifications.length];
    setToastQueue((current) => [next, ...current].slice(0, 3));
  }

  return (
    <div className="min-h-screen bg-[color:var(--kit-bg)] text-[color:var(--kit-fg)]" style={{ ...themeVars, fontFamily: "var(--kit-body-font)" }}>
      <div className={cn("relative isolate overflow-hidden", patternClassName(kit.theme.pattern))}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--kit-bg-alt),transparent_50%)] opacity-80" />
        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
          <header className={cn("flex flex-col gap-5 p-5 md:p-6", panelClass(kit))} style={panelStyle(kit, true)}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-[color:var(--kit-primary)] text-[color:var(--kit-primary-foreground)]">
                  <WandSparkles className="size-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--kit-muted)]">{kit.heroEyebrow}</p>
                  <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ fontFamily: "var(--kit-heading-font)" }}>
                    {kit.title}
                  </h1>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className={buttonClass("primary")} onClick={pushToast} type="button">
                  <BellRing className="size-4" />
                  Trigger toast
                </button>
                <button className={buttonClass("ghost")} onClick={() => setCommandOpen(true)} type="button">
                  <Command className="size-4" />
                  Command palette
                </button>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone="accent">{kit.styleLabel}</Badge>
                  <Badge tone="success">{kit.track === "smart-city" ? "Smart city" : "Free topic"}</Badge>
                  <Badge tone="primary">{kit.topic}</Badge>
                </div>
                <p className="max-w-3xl text-base leading-7 text-[color:var(--kit-muted)]">{kit.summary}</p>
                <p className="max-w-3xl text-sm leading-7 text-[color:var(--kit-muted)]">{kit.heroDescription}</p>
                <div className="rounded-[calc(var(--kit-radius)-0.25rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <nav className="flex flex-wrap gap-2">
                      {kit.nav.map((item) => (
                        <button key={item} className="rounded-full border border-[color:var(--kit-border)] px-3 py-2 text-sm hover:bg-[color:var(--kit-surface-strong)]" type="button">
                          {item}
                        </button>
                      ))}
                    </nav>
                    <div className="flex items-center gap-2 rounded-full border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] px-3 py-2 text-sm text-[color:var(--kit-muted)]">
                      <Search className="size-4" />
                      {kit.examples.searchPlaceholder}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                {kit.metrics.slice(0, 2).map((metric) => (
                  <div key={metric.label} className="rounded-[calc(var(--kit-radius)-0.3rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] p-4">
                    <p className="text-sm text-[color:var(--kit-muted)]">{metric.label}</p>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <p className="text-3xl font-semibold text-[color:var(--kit-fg)]">{metric.value}</p>
                      <Badge tone={metric.tone}>{metric.trend}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </header>

          <main className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="flex flex-col gap-6">
              <SectionFrame kit={kit} icon={<LayoutGrid className="size-4" />} eyebrow="Foundations" title="Design tokens and visual grammar" description="Each kit exposes color, radius, shadow, and type as reusable defaults rather than one-off page styling.">
                <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {kit.palette.map((swatch) => (
                      <div key={swatch.label} className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-4">
                        <div className="h-14 rounded-2xl" style={{ backgroundColor: swatch.value }} />
                        <p className="mt-3 text-sm font-semibold text-[color:var(--kit-fg)]">{swatch.label}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.24em] text-[color:var(--kit-muted)]">{swatch.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-4">
                    <div className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--kit-muted)]">Heading style</p>
                      <p className="mt-3 text-4xl font-semibold" style={{ fontFamily: "var(--kit-heading-font)" }}>System typography</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--kit-muted)]">Each worktree changes the voice through tokens, shape, and pace rather than recoloring the same layout.</p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <TokenCard label="Radius" value={kit.theme.radius} />
                      <TokenCard label="Chrome" value={kit.theme.chrome} />
                      <TokenCard label="Pattern" value={kit.theme.pattern} />
                    </div>
                  </div>
                </div>
              </SectionFrame>

              <SectionFrame kit={kit} icon={<Sparkles className="size-4" />} eyebrow="Actions" title="Buttons, badges, tabs, and selection" description="Core actions are exposed with a small but reusable variant set that can scale into a real component library.">
                <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="flex flex-col gap-4 rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                    <div className="flex flex-wrap gap-3">
                      <button className={buttonClass("primary")} type="button">Primary action</button>
                      <button className={buttonClass("secondary")} type="button">Secondary</button>
                      <button className={buttonClass("ghost")} type="button">Ghost</button>
                      <button className={buttonClass("danger")} type="button">Destructive</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge tone="primary">Primary badge</Badge>
                      <Badge tone="accent">Accent badge</Badge>
                      <Badge tone="success">Success badge</Badge>
                      <Badge tone="warning">Warning badge</Badge>
                    </div>
                  </div>

                  <div className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                    <div className="flex flex-wrap gap-2">
                      {kit.tabs.map((tab) => {
                        const active = activeTab === tab;
                        return (
                          <button
                            key={tab}
                            className={cn("rounded-full px-4 py-2 text-sm font-medium transition", active ? "bg-[color:var(--kit-primary)] text-[color:var(--kit-primary-foreground)]" : "border border-[color:var(--kit-border)] bg-transparent text-[color:var(--kit-fg)]")}
                            onClick={() => setActiveTab(tab)}
                            type="button"
                          >
                            {tab}
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-4 rounded-[calc(var(--kit-radius)-0.45rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] p-4">
                      <p className="text-sm font-semibold text-[color:var(--kit-fg)]">{activeTab}</p>
                      <p className="mt-2 text-sm leading-6 text-[color:var(--kit-muted)]">Visible active states make the kit easier to implement and harder to misuse.</p>
                    </div>
                  </div>
                </div>
              </SectionFrame>

              <SectionFrame kit={kit} icon={<Layers className="size-4" />} eyebrow="Forms" title="Field patterns, filters, and calendar blocks" description="The form layer balances standard controls with reusable filter, scheduling, and message-entry patterns.">
                <div className="grid gap-4 xl:grid-cols-[1fr_0.85fr]">
                  <div className="grid gap-4 rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label={kit.examples.inputLabel}>
                        <input className="h-12 rounded-[calc(var(--kit-radius)-0.45rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] px-4 outline-none focus:border-[color:var(--kit-primary)] focus:ring-4 focus:ring-[color:var(--kit-focus)]" placeholder={kit.examples.inputPlaceholder} />
                      </Field>
                      <Field label={kit.examples.selectLabel}>
                        <select className="h-12 rounded-[calc(var(--kit-radius)-0.45rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] px-4 outline-none focus:border-[color:var(--kit-primary)] focus:ring-4 focus:ring-[color:var(--kit-focus)]">
                          <option>Balanced</option>
                          <option>Compact</option>
                          <option>High visibility</option>
                        </select>
                      </Field>
                    </div>
                    <Field label={kit.examples.textareaLabel}>
                      <textarea className="min-h-28 rounded-[calc(var(--kit-radius)-0.45rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] px-4 py-3 outline-none focus:border-[color:var(--kit-primary)] focus:ring-4 focus:ring-[color:var(--kit-focus)]" placeholder={kit.examples.textareaPlaceholder} />
                    </Field>
                    <div className="flex flex-wrap gap-2">
                      {kit.filters.map((filter) => {
                        const active = filters.includes(filter);
                        return (
                          <button
                            key={filter}
                            className={cn("rounded-full px-3 py-2 text-sm transition", active ? "bg-[color:var(--kit-primary)] text-[color:var(--kit-primary-foreground)]" : "border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] text-[color:var(--kit-fg)]")}
                            onClick={() => toggleFilter(filter)}
                            type="button"
                          >
                            {filter}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--kit-muted)]">Calendar</p>
                          <p className="mt-1 text-lg font-semibold text-[color:var(--kit-fg)]">{kit.calendar.month}</p>
                        </div>
                        <CalendarDays className="size-5 text-[color:var(--kit-muted)]" />
                      </div>
                      <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs text-[color:var(--kit-muted)]">
                        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => <span key={day}>{day}</span>)}
                      </div>
                      <div className="mt-3 grid grid-cols-7 gap-2">
                        {Array.from({ length: 28 }, (_, index) => index + 1).map((day) => {
                          const selected = kit.calendar.selectedDays.includes(day);
                          return (
                            <div key={day} className={cn("flex aspect-square items-center justify-center rounded-2xl text-sm", selected ? "bg-[color:var(--kit-primary)] text-[color:var(--kit-primary-foreground)]" : "border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] text-[color:var(--kit-fg)]")}>
                              {day}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <button className={buttonClass("secondary")} onClick={() => setDialogOpen(true)} type="button">Open modal preview</button>
                  </div>
                </div>
              </SectionFrame>

              <SectionFrame kit={kit} icon={<Menu className="size-4" />} eyebrow="Navigation" title="Navbar, sidebar, and command surfaces" description="Navigation is shown as reusable shells instead of product-specific screens.">
                <div className="grid gap-4 xl:grid-cols-[0.72fr_1.28fr]">
                  <aside className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-4">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-2xl bg-[color:var(--kit-secondary)] text-[color:var(--kit-fg)]">
                        <Database className="size-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[color:var(--kit-fg)]">{kit.topic}</p>
                        <p className="text-xs text-[color:var(--kit-muted)]">Sidebar shell</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      {kit.sidebar.map((section) => (
                        <div key={section.title} className="flex flex-col gap-2">
                          <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--kit-muted)]">{section.title}</p>
                          {section.items.map((item, index) => (
                            <button key={item} className={cn("flex items-center justify-between rounded-[calc(var(--kit-radius)-0.5rem)] px-3 py-2 text-sm transition", index === 0 ? "bg-[color:var(--kit-secondary)] text-[color:var(--kit-fg)]" : "hover:bg-[color:var(--kit-surface-alt)]")} type="button">
                              {item}
                              <ChevronRight className="size-4 text-[color:var(--kit-muted)]" />
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  </aside>

                  <div className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-[calc(var(--kit-radius)-0.5rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] px-4 py-3">
                      <div>
                        <p className="text-sm font-semibold text-[color:var(--kit-fg)]">Top navigation shell</p>
                        <p className="text-xs text-[color:var(--kit-muted)]">Reusable chrome</p>
                      </div>
                      <nav className="flex flex-wrap gap-2">
                        {kit.nav.map((item) => (
                          <button key={item} className="rounded-full border border-[color:var(--kit-border)] px-3 py-2 text-sm hover:bg-[color:var(--kit-surface-strong)]" type="button">
                            {item}
                          </button>
                        ))}
                      </nav>
                    </div>
                    <div className="mt-4 rounded-[calc(var(--kit-radius)-0.5rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] p-4 text-sm text-[color:var(--kit-muted)]">
                      Command surfaces combine search, navigation, and quick actions without tying the kit to a product IA.
                    </div>
                  </div>
                </div>
              </SectionFrame>

              <SectionFrame kit={kit} icon={<BellRing className="size-4" />} eyebrow="Feedback" title="Notifications, empty states, and loading shells" description="Feedback components are styled to match the kit while staying predictable and implementation-friendly.">
                <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
                  <div className="grid gap-3">
                    {kit.notifications.map((item) => (
                      <NotificationCard key={item.title} item={item} />
                    ))}
                  </div>
                  <div className="grid gap-4">
                    <div className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                      <p className="text-sm font-semibold text-[color:var(--kit-fg)]">Empty state</p>
                      <div className="mt-4 rounded-[calc(var(--kit-radius)-0.45rem)] border border-[color:var(--kit-border)] border-dashed bg-[color:var(--kit-surface-alt)] p-6 text-center">
                        <p className="text-lg font-semibold text-[color:var(--kit-fg)]">No components pinned yet</p>
                        <p className="mt-2 text-sm text-[color:var(--kit-muted)]">Save commonly used patterns here so teams can compare them quickly.</p>
                        <button className={cn("mt-4", buttonClass("primary"))} type="button">Add pinned pattern</button>
                      </div>
                    </div>
                    <div className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                      <p className="text-sm font-semibold text-[color:var(--kit-fg)]">Loading shell</p>
                      <div className="mt-4 grid gap-3">
                        <div className="h-4 w-32 animate-pulse rounded-full bg-[color:var(--kit-secondary)]" />
                        <div className="h-16 animate-pulse rounded-[calc(var(--kit-radius)-0.5rem)] bg-[color:var(--kit-surface-alt)]" />
                        <div className="h-16 animate-pulse rounded-[calc(var(--kit-radius)-0.5rem)] bg-[color:var(--kit-surface-alt)]" />
                      </div>
                    </div>
                  </div>
                </div>
              </SectionFrame>

              <SectionFrame kit={kit} icon={<TableProperties className="size-4" />} eyebrow="Data display" title="Stat blocks, chart shells, and table patterns" description="Data display is intentionally reusable: small metrics, a chart container, and a high-signal table.">
                <div className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {kit.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-4">
                        <p className="text-sm text-[color:var(--kit-muted)]">{metric.label}</p>
                        <div className="mt-3 flex items-end justify-between gap-3">
                          <p className="text-2xl font-semibold text-[color:var(--kit-fg)]">{metric.value}</p>
                          <Badge tone={metric.tone}>{metric.trend}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
                    <div className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                      <p className="text-sm font-semibold text-[color:var(--kit-fg)]">Chart shell</p>
                      <div className="mt-5 flex min-h-56 items-end gap-3">
                        {kit.chart.map((bar) => (
                          <div key={bar.label} className="flex flex-1 flex-col items-center gap-3">
                            <div className={cn("w-full rounded-t-[1rem]", toneClassNames[bar.tone])} style={{ height: `${Math.max(22, Number.parseInt(bar.value, 10) * 1.6)}px` }} />
                            <div className="text-center">
                              <p className="text-sm font-medium text-[color:var(--kit-fg)]">{bar.label}</p>
                              <p className="text-xs text-[color:var(--kit-muted)]">{bar.trend}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)]">
                      <table className="min-w-full divide-y divide-[color:var(--kit-border)] text-left text-sm">
                        <thead className="bg-[color:var(--kit-surface-alt)] text-[color:var(--kit-muted)]">
                          <tr>
                            <th className="px-4 py-3 font-medium">Module</th>
                            <th className="px-4 py-3 font-medium">State</th>
                            <th className="px-4 py-3 font-medium">Metric</th>
                            <th className="px-4 py-3 font-medium">Owner</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[color:var(--kit-border)]">
                          {kit.table.map((row) => (
                            <tr key={row.name} className="text-[color:var(--kit-fg)]">
                              <td className="px-4 py-4">{row.name}</td>
                              <td className="px-4 py-4">{row.state}</td>
                              <td className="px-4 py-4">{row.metric}</td>
                              <td className="px-4 py-4 text-[color:var(--kit-muted)]">{row.owner}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </SectionFrame>

              <SectionFrame kit={kit} icon={<Database className="size-4" />} eyebrow="Composition" title="Component composition examples" description="This panel shows how the primitives combine into stronger system surfaces without becoming an app design.">
                <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
                  <div className="grid gap-4">
                    {kit.composition.map((card) => (
                      <div key={card.title} className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm text-[color:var(--kit-muted)]">{card.title}</p>
                          <Badge tone="primary">{card.value}</Badge>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-[color:var(--kit-muted)]">{card.detail}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-[calc(var(--kit-radius)-0.4rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-strong)] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[color:var(--kit-fg)]">Command set</p>
                        <p className="text-sm text-[color:var(--kit-muted)]">Reusable action list</p>
                      </div>
                      <button className={buttonClass("secondary")} onClick={() => setCommandOpen(true)} type="button">Open</button>
                    </div>
                    <div className="mt-4 grid gap-3">
                      {kit.commandItems.map((item) => (
                        <div key={item} className="flex items-center justify-between rounded-[calc(var(--kit-radius)-0.5rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Command className="size-4 text-[color:var(--kit-muted)]" />
                            <span className="text-sm text-[color:var(--kit-fg)]">{item}</span>
                          </div>
                          <ChevronRight className="size-4 text-[color:var(--kit-muted)]" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionFrame>
            </div>

            <aside className="flex flex-col gap-4 xl:sticky xl:top-6 xl:self-start">
              <div className={cn("p-4", panelClass(kit))} style={panelStyle(kit, true)}>
                <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--kit-muted)]">Toast stack</p>
                <div className="mt-4 flex flex-col gap-3">
                  {toastQueue.map((item) => (
                    <NotificationCard key={`${item.title}-${item.tone}`} item={item} />
                  ))}
                </div>
              </div>
              <div className={cn("p-4", panelClass(kit))} style={panelStyle(kit, true)}>
                <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--kit-muted)]">Manifest notes</p>
                <div className="mt-4 grid gap-3">
                  <TokenCard label="Track" value={kit.track} />
                  <TokenCard label="Topic" value={kit.topic} />
                  <TokenCard label="Style" value={kit.styleLabel} />
                </div>
              </div>
            </aside>
          </main>
        </div>
      </div>

      {dialogOpen ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/55 p-4">
          <div className={cn("w-full max-w-lg p-6", panelClass(kit))} style={panelStyle(kit, true)}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--kit-muted)]">Overlay</p>
                <h3 className="mt-2 text-2xl font-semibold text-[color:var(--kit-fg)]" style={{ fontFamily: "var(--kit-heading-font)" }}>Modal preview</h3>
              </div>
              <button className={buttonClass("ghost")} onClick={() => setDialogOpen(false)} type="button">
                <X className="size-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-7 text-[color:var(--kit-muted)]">This modal shell is intentionally generic so the chosen kit can extend it into confirmation, form, or detail overlays later.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className={buttonClass("primary")} onClick={() => setDialogOpen(false)} type="button">Confirm</button>
              <button className={buttonClass("secondary")} onClick={() => setDialogOpen(false)} type="button">Cancel</button>
            </div>
          </div>
        </div>
      ) : null}

      {commandOpen ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-20">
          <div className={cn("w-full max-w-2xl p-4", panelClass(kit))} style={panelStyle(kit, true)}>
            <div className="flex items-center gap-3 rounded-[calc(var(--kit-radius)-0.5rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] px-4 py-3">
              <Search className="size-4 text-[color:var(--kit-muted)]" />
              <input className="w-full bg-transparent text-sm text-[color:var(--kit-fg)] outline-none" defaultValue={kit.examples.searchPlaceholder} />
              <button className={buttonClass("ghost")} onClick={() => setCommandOpen(false)} type="button">
                <X className="size-4" />
              </button>
            </div>
            <div className="mt-4 grid gap-2">
              {kit.commandItems.map((item) => (
                <button key={item} className="flex items-center justify-between rounded-[calc(var(--kit-radius)-0.5rem)] border border-[color:var(--kit-border)] bg-[color:var(--kit-surface-alt)] px-4 py-3 text-left hover:bg-[color:var(--kit-surface-strong)]" onClick={() => setCommandOpen(false)} type="button">
                  <span className="text-sm text-[color:var(--kit-fg)]">{item}</span>
                  <ChevronRight className="size-4 text-[color:var(--kit-muted)]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
