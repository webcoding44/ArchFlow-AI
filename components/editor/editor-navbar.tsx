"use client"

import { GitBranch, LayoutTemplate, PanelLeftClose, PanelLeftOpen, Save, Share2, Sparkles } from "lucide-react"
import { UserButton } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import type { SaveStatus } from "@/hooks/use-canvas-autosave"

interface EditorNavbarProps {
  isOpen: boolean
  onToggle: () => void
  projectName?: string
  isAiSidebarOpen?: boolean
  onToggleAiSidebar?: () => void
  onOpenShareDialog?: () => void
  onOpenTemplates?: () => void
  saveStatus?: SaveStatus
  onSave?: () => void
}

export function EditorNavbar({
  isOpen,
  onToggle,
  projectName,
  isAiSidebarOpen = false,
  onToggleAiSidebar,
  onOpenShareDialog,
  onOpenTemplates,
  saveStatus,
  onSave,
}: EditorNavbarProps) {
  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center justify-between border-b border-border-default bg-bg-surface/95 px-3 shadow-sm shadow-black/10 backdrop-blur-xl sm:px-5">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Button variant="ghost" size="icon" onClick={onToggle}>
          {isOpen ? (
            <PanelLeftClose className="h-5 w-5" />
          ) : (
            <PanelLeftOpen className="h-5 w-5" />
          )}
          <span className="sr-only">Toggle sidebar</span>
        </Button>

        <div className="flex shrink-0 items-center gap-2 border-r border-border-default pr-3 sm:pr-4">
          <div className="flex size-8 items-center justify-center rounded-[10px] border border-accent-primary/25 bg-accent-primary/10 text-accent-primary"><GitBranch className="size-4"/></div>
          <span className="hidden text-sm font-semibold tracking-[-.025em] text-text-primary sm:inline">ArchFlow<span className="text-accent-primary">-AI</span></span>
        </div>
        <div className="min-w-0">
          {projectName ? <><p className="truncate text-sm font-medium text-text-primary">{projectName}</p><p className="text-[10px] uppercase tracking-[.12em] text-text-faint">Architecture workspace</p></> : <p className="text-xs font-medium text-text-muted">Workspace</p>}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        {onToggleAiSidebar ? (
          <>
            {onSave ? (
              <Button
                variant="outline"
                size="sm"
                className="gap-2 rounded-xl px-2.5 sm:px-3"
                onClick={onSave}
                disabled={saveStatus === "saving"}
              >
                <Save className="h-4 w-4" />
                <span className="hidden sm:inline">{saveStatus === "saving"
                  ? "Saving…"
                  : saveStatus === "saved"
                  ? "Saved"
                  : saveStatus === "error"
                  ? "Error"
                  : "Save"}</span>
              </Button>
            ) : null}
            {onOpenTemplates ? (
              <Button
                variant="outline"
                size="sm"
                className="gap-2 rounded-xl px-2.5 sm:px-3"
                onClick={onOpenTemplates}
              >
                <LayoutTemplate className="size-4" />
                <span className="hidden sm:inline">Templates</span>
              </Button>
            ) : null}
            {onOpenShareDialog ? (
              <Button
                variant="outline"
                size="sm"
                className="gap-2 rounded-xl px-2.5 sm:px-3"
                onClick={onOpenShareDialog}
              >
                <Share2 className="size-4" />
                <span className="hidden sm:inline">Share</span>
              </Button>
            ) : null}
            <Button
              variant={isAiSidebarOpen ? "default" : "outline"}
              size="sm"
              className="gap-2 rounded-xl px-2.5 sm:px-3"
              onClick={onToggleAiSidebar}
            >
              <Sparkles className="size-4" />
              <span className="hidden sm:inline">AI workspace</span>
            </Button>
          </>
        ) : null}

        <div className="ml-1 border-l border-border-default pl-2"><UserButton /></div>
      </div>
    </header>
  )
}
