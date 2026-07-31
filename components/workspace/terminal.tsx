"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";
import { useWebContainer } from "@/components/workspace/webcontainer-provider";
import { useWorkspaceReady } from "@/components/workspace/workspace-ready-provider";
import { WorkspacePanel } from "@/components/workspace/workspace-panel";
import { WorkspaceToolbarTooltip } from "@/components/workspace/workspace-toolbar-tooltip";
import { getWorkspacePathEnv } from "@/lib/webcontainer/setup-workspace";
import {
  getTerminalTheme,
  getWorkspaceMonoFontFamily,
  syncWorkspaceUiFontSize,
  WORKSPACE_FONT_SIZE,
  WORKSPACE_LINE_HEIGHT,
  workspaceUi,
} from "@/lib/workspace/colors";
import { cn } from "@/lib/utils";

type TerminalPanelProps = {
  minimized?: boolean;
  onMinimizedChange?: (minimized: boolean) => void;
};

export function TerminalPanel({
  minimized = false,
  onMinimizedChange,
}: TerminalPanelProps) {
  const { webcontainer, status } = useWebContainer();
  const { reportPanelReady, resetPanelReady } = useWorkspaceReady();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";
  const containerRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<Terminal | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.options.theme = getTerminalTheme(isDark);
    }
  }, [isDark]);

  useEffect(() => {
    if (!containerRef.current || !webcontainer || status !== "ready") return;

    const terminal = new Terminal({
      convertEol: true,
      fontFamily: getWorkspaceMonoFontFamily(),
      fontSize: WORKSPACE_FONT_SIZE,
      lineHeight: WORKSPACE_LINE_HEIGHT,
      theme: getTerminalTheme(isDark),
    });
    const fitAddon = new FitAddon();

    terminal.loadAddon(fitAddon);
    terminal.open(containerRef.current);
    fitAddon.fit();

    requestAnimationFrame(() => {
      fitAddon.fit();
      syncWorkspaceUiFontSize();
    });

    terminalRef.current = terminal;
    fitAddonRef.current = fitAddon;

    const instance = webcontainer;
    let shellProcess: Awaited<ReturnType<typeof instance.spawn>> | null = null;
    let inputWriter: WritableStreamDefaultWriter<string> | null = null;
    let cancelled = false;

    async function startShell() {
      shellProcess = await instance.spawn("jsh", {
        terminal: {
          cols: terminal.cols,
          rows: terminal.rows,
        },
        env: getWorkspacePathEnv(),
      });

      if (cancelled) {
        shellProcess.kill();
        return;
      }

      inputWriter = shellProcess.input.getWriter();

      void shellProcess.output.pipeTo(
        new WritableStream({
          write(data) {
            terminal.write(data);
          },
        }),
      );

      terminal.onData((data) => {
        void inputWriter?.write(data);
      });

      reportPanelReady("terminal");
    }

    void startShell();

    const resizeObserver = new ResizeObserver(() => {
      fitAddon.fit();
    });
    resizeObserver.observe(containerRef.current);

    terminal.onResize(({ cols, rows }) => {
      void shellProcess?.resize({ cols, rows });
    });

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      void inputWriter?.close();
      shellProcess?.kill();
      terminal.dispose();
      terminalRef.current = null;
      fitAddonRef.current = null;
      resetPanelReady("terminal");
    };
  }, [webcontainer, status, reportPanelReady, resetPanelReady]);

  useEffect(() => {
    if (minimized || !fitAddonRef.current) return;

    requestAnimationFrame(() => {
      fitAddonRef.current?.fit();
      syncWorkspaceUiFontSize();
    });
  }, [minimized]);

  if (status !== "ready") {
    return (
      <div className="flex h-full min-h-0 items-center justify-center text-sm text-muted-foreground">
        Terminal will be available once the environment is ready.
      </div>
    );
  }

  return (
    <WorkspacePanel
      title="Terminal"
      headerExtra={
        onMinimizedChange ? (
          <WorkspaceToolbarTooltip
            label={minimized ? "Expand terminal" : "Minimize terminal"}
          >
            <button
              type="button"
              aria-expanded={!minimized}
              aria-label={minimized ? "Expand terminal" : "Minimize terminal"}
              className={cn(
                "rounded p-1",
                workspaceUi.textMuted,
                workspaceUi.bgHover,
                workspaceUi.hoverText,
              )}
              onClick={() => onMinimizedChange(!minimized)}
            >
              {minimized ? (
                <ChevronUp className="size-3.5" />
              ) : (
                <ChevronDown className="size-3.5" />
              )}
            </button>
          </WorkspaceToolbarTooltip>
        ) : null
      }
      bodyClassName={cn(
        workspaceUi.bg,
        "relative min-h-0",
        minimized && "hidden",
      )}
    >
      <div ref={containerRef} className="workspace-terminal-host" />
    </WorkspacePanel>
  );
}
