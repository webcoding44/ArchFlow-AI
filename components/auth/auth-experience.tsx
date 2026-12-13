import { ArrowDown, ArrowRight, Boxes, Database, GitBranch, Sparkles } from "lucide-react"

export function AuthExperience({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[minmax(0,1.08fr)_minmax(420px,.92fr)]">
      <section className="relative hidden overflow-hidden border-r border-border-default bg-bg-surface px-12 py-10 lg:flex lg:flex-col xl:px-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_18%,rgba(56,189,248,.12),transparent_38%),radial-gradient(ellipse_at_88%_82%,rgba(118,104,245,.10),transparent_35%)]" />
        <Brand />
        <div className="relative my-auto max-w-2xl py-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-primary/20 bg-accent-primary-dim px-3 py-1.5 text-xs font-medium tracking-wide text-accent-primary">
            <Sparkles className="size-3.5" /> AI-powered system design
          </div>
          <h1 className="max-w-xl text-5xl font-semibold leading-[1.08] tracking-[-.045em] text-text-primary xl:text-6xl">
            Describe it. Watch it architect itself.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-text-muted">
            Turn an idea into a living system map. Shape it together, then ship a technical spec your team can build from.
          </p>

          <div className="relative mt-12 h-64 overflow-hidden rounded-2xl border border-border-default bg-bg-base/75 p-5 shadow-2xl shadow-black/20">
            <div className="absolute inset-0 bg-[radial-gradient(#344761_1px,transparent_1px)] [background-size:18px_18px] opacity-40" />
            <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs><linearGradient id="flow-line" x1="0" x2="1"><stop stopColor="var(--color-accent-primary)" stopOpacity=".4"/><stop offset="1" stopColor="var(--color-accent-ai-text)" stopOpacity=".7"/></linearGradient></defs>
              <path d="M115 128 C175 128 170 62 235 62 M115 128 H235 M300 62 C355 62 350 128 420 128 M300 128 H420" fill="none" stroke="url(#flow-line)" strokeWidth="2" strokeDasharray="5 6" />
              <path d="M482 128 H545" fill="none" stroke="url(#flow-line)" strokeWidth="2" strokeDasharray="5 6" />
            </svg>
            <div className="absolute left-[5%] top-[43%] flex size-12 items-center justify-center rounded-xl border border-accent-primary/30 bg-accent-primary/10 text-accent-primary"><GitBranch className="size-5" /></div>
            <div className="absolute left-[38%] top-[18%] flex size-12 items-center justify-center rounded-xl border border-accent-ai/30 bg-accent-ai/10 text-accent-ai-text"><Boxes className="size-5" /></div>
            <div className="absolute left-[38%] top-[43%] flex size-12 items-center justify-center rounded-xl border border-accent-primary/30 bg-accent-primary/10 text-accent-primary"><Sparkles className="size-5" /></div>
            <div className="absolute left-[70%] top-[43%] flex size-12 items-center justify-center rounded-xl border border-state-success/30 bg-state-success/10 text-state-success"><Database className="size-5" /></div>
            <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg border border-border-default bg-bg-surface/90 px-3 py-2 text-[11px] text-text-muted"><span className="size-1.5 rounded-full bg-state-success" /> Shared canvas <ArrowRight className="size-3" /></div>
            <div className="absolute left-5 top-4 font-mono text-[10px] uppercase tracking-[.18em] text-text-faint">System map / live</div>
          </div>

          <div className="mt-8 grid max-w-xl grid-cols-3 gap-4">
            {["AI-generated architecture", "Live team editing", "Build-ready specs"].map((item, index) => (
              <div key={item} className="border-l border-border-subtle pl-3">
                <p className="font-mono text-[10px] text-accent-primary">0{index + 1}</p>
                <p className="mt-1 text-xs leading-5 text-text-secondary">{item}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-text-faint">ArchFlow-AI · Architecture, made collaborative.</p>
      </section>

      <section className="relative flex min-h-screen flex-col items-center justify-center px-5 py-10 sm:px-10">
        <div className="absolute left-5 top-6 lg:hidden"><Brand /></div>
        <div className="w-full max-w-[420px] pt-14 lg:pt-0">
          <div className="mb-8 text-center lg:text-left">
            <p className="text-sm font-medium text-accent-primary">Your workspace starts here</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-.035em] text-text-primary">Build your next system.</h2>
            <p className="mt-2 text-sm leading-6 text-text-muted">Sign in or create an account to continue to ArchFlow-AI.</p>
          </div>
          <div className="rounded-2xl border border-border-default bg-bg-surface p-5 shadow-2xl shadow-black/20 sm:p-7">
            {children}
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-text-faint"><ArrowDown className="size-3"/> A clearer path from idea to architecture.</p>
        </div>
      </section>
    </main>
  )
}

function Brand() {
  return (
    <div className="relative flex items-center gap-3">
      <div className="flex size-9 items-center justify-center rounded-xl border border-accent-primary/25 bg-accent-primary/10 text-accent-primary shadow-lg shadow-black/20">
        <GitBranch className="size-5" />
      </div>
      <div>
        <p className="text-sm font-semibold tracking-[-.02em] text-text-primary">ArchFlow<span className="text-accent-primary">-AI</span></p>
        <p className="text-[10px] tracking-[.08em] text-text-faint">SYSTEM DESIGN STUDIO</p>
      </div>
    </div>
  )
}
