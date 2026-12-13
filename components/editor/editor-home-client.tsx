"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Boxes, Plus, Sparkles } from "lucide-react"
import { EditorNavbar } from "@/components/editor/editor-navbar"
import { ProjectSidebar } from "@/components/editor/project-sidebar"
import { ProjectDialogs } from "@/components/editor/project-dialogs"
import { Button } from "@/components/ui/button"
import { useProjectActions, type ProjectRow } from "@/hooks/use-project-actions"

interface EditorHomeClientProps {
  ownedProjects: ProjectRow[]
  sharedProjects: ProjectRow[]
}

export function EditorHomeClient({ ownedProjects, sharedProjects }: EditorHomeClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const actions = useProjectActions()

  return (
    <div className="flex flex-col h-screen bg-bg-base">
      <EditorNavbar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((prev) => !prev)}
      />
      <ProjectSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        ownedProjects={ownedProjects}
        sharedProjects={sharedProjects}
        onNewProject={actions.openCreate}
        onRename={actions.openRename}
        onDelete={actions.openDelete}
      />
      <main className="flex-1 overflow-hidden flex items-center justify-center">
        <div className="h-full w-full overflow-y-auto px-5 py-10 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-border-default bg-[radial-gradient(ellipse_at_85%_0%,rgba(56,189,248,.12),transparent_38%),linear-gradient(135deg,#111a2b,#101827)] p-7 sm:p-10 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-ai/25 bg-accent-ai/10 px-3 py-1.5 text-xs font-medium text-accent-ai-text"><Sparkles className="size-3.5"/> Your architecture studio</div>
                <h1 className="text-3xl font-semibold leading-tight tracking-[-.04em] text-text-primary sm:text-4xl">From first idea to system map.</h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-text-muted sm:text-base">Describe what you’re building. Let AI draft the architecture, refine it with your team, and turn the result into a technical spec.</p>
              </div>
              <Button onClick={actions.openCreate} className="h-11 shrink-0 gap-2 rounded-xl px-5 shadow-lg shadow-sky-950/25">
                <Plus className="size-4" /> New project
              </Button>
            </div>

            <div className="mt-10 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[.18em] text-text-faint">Workspace</p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-text-primary">Your projects</h2>
              </div>
              <button onClick={() => setSidebarOpen(true)} className="text-xs font-medium text-accent-primary transition-colors hover:text-text-primary">Browse all projects <span aria-hidden="true">→</span></button>
            </div>

            {ownedProjects.length + sharedProjects.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-border-subtle bg-bg-surface/50 px-6 py-12 text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-border-default bg-bg-elevated text-accent-primary"><Boxes className="size-5"/></div>
                <h3 className="mt-4 text-sm font-semibold text-text-primary">Your canvas is ready</h3>
                <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-text-muted">Create a project to start mapping services, data stores, and the connections between them.</p>
                <Button variant="outline" onClick={actions.openCreate} className="mt-5 gap-2 rounded-xl"><Plus className="size-4"/> Create your first project</Button>
              </div>
            ) : (
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {[...ownedProjects, ...sharedProjects].map((project, index) => (
                  <Link key={project.id} href={`/editor/${project.id}`} className="group rounded-2xl border border-border-default bg-bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/35 hover:bg-bg-elevated focus-visible:outline-none">
                    <div className="flex items-start justify-between">
                      <div className="flex size-10 items-center justify-center rounded-xl border border-border-default bg-bg-elevated text-accent-primary"><Boxes className="size-4"/></div>
                      <ArrowRight className="size-4 text-text-faint transition-all group-hover:translate-x-0.5 group-hover:text-accent-primary"/>
                    </div>
                    <h3 className="mt-5 truncate text-sm font-semibold text-text-primary">{project.name}</h3>
                    <p className="mt-1 font-mono text-[10px] text-text-faint">{index < ownedProjects.length ? "MY PROJECT" : "SHARED WITH YOU"}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <ProjectDialogs {...actions} />
    </div>
  )
}
