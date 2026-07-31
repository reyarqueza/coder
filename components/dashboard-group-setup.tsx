"use client";

import { DashboardTypewriterSections } from "@/components/dashboard-typewriter-sections";
import { pressStart2P } from "@/lib/fonts/press-start-2p";
import type { QuestionSection } from "@/lib/questions/types";
import type { QuestionGroupId } from "@/lib/questions/types";
import type { SessionMode } from "@/lib/session/mode";
import { cn } from "@/lib/utils";

const BLANK_APP = `export default function App() {
  return <div></div>;
}`;

function getSetupSections(
  groupId?: QuestionGroupId,
  mode: SessionMode = "challenge",
): QuestionSection[] {
  const isPractice = mode === "practice";
  const intro = isPractice
    ? "Before you begin, scaffold a React app with Vite using the terminal below."
    : "Before the quiz begins, scaffold a React app with Vite using the terminal below.";
  const outro = isPractice
    ? "When ready, click Start to begin."
    : "When ready, click Start to begin the quiz.";

  if (groupId === "react-spa-products-category-page") {
    return [
      {
        type: "text",
        content: `${intro} Starter files include shadcn-style Card components (plain CSS — no extra installs needed).`,
      },
      {
        type: "text",
        content: "1. Scaffold a React app named my-app:",
      },
      {
        type: "code",
        content: "npm create vite@latest my-app -- --template react",
        lineNumbers: false,
      },
      {
        type: "text",
        content: "2. Install dependencies and start the dev server:",
      },
      {
        type: "code",
        content: "cd my-app && npm install && npm run dev",
        lineNumbers: false,
      },
      {
        type: "text",
        content:
          "3. Confirm the dev server is running — look for a local URL in the terminal output.",
      },
      {
        type: "text",
        content:
          "4. When you click Start, starter files include src/components/ui/card.jsx and src/index.css. Import Card components from '@/components/ui/card' to render products.",
      },
      {
        type: "text",
        content: `5. If the dev server was already running, restart it after clicking Start so vite.config.js picks up the @ path alias.\n\n${outro}`,
      },
    ];
  }

  return [
    {
      type: "text",
      content: intro,
    },
    {
      type: "text",
      content: "1. Scaffold a React app named my-app:",
    },
    {
      type: "code",
      content: "npm create vite@latest my-app -- --template react",
      lineNumbers: false,
    },
    {
      type: "text",
      content: "2. Install dependencies and start the dev server:",
    },
    {
      type: "code",
      content: "cd my-app && npm install && npm run dev",
      lineNumbers: false,
    },
    {
      type: "text",
      content:
        "3. Confirm the dev server is running — look for a local URL in the terminal output.",
    },
    {
      type: "text",
      content:
        "4. Replace src/App.jsx with a blank component (you can use the editor after clicking Start):",
    },
    {
      type: "code",
      content: BLANK_APP,
    },
    {
      type: "text",
      content: `5. Clear src/App.css (optional).\n\n${outro}`,
    },
  ];
}

type DashboardGroupSetupProps = {
  active: boolean;
  groupId?: QuestionGroupId;
  mode?: SessionMode;
  onComplete?: () => void;
};

export function DashboardGroupSetup({
  active,
  groupId,
  mode = "challenge",
  onComplete,
}: DashboardGroupSetupProps) {
  const sections = getSetupSections(groupId, mode);
  const sectionKey =
    groupId === "react-spa-products-category-page"
      ? "react-spa-setup"
      : "react-hooks-setup";

  return (
    <div className="space-y-2">
      {active ? (
        <p
          className={cn(
            pressStart2P.className,
            "text-sm leading-relaxed text-muted-foreground",
          )}
        >
          Setup
        </p>
      ) : null}
      <DashboardTypewriterSections
        sections={sections}
        active={active}
        sectionKey={sectionKey}
        onComplete={onComplete}
        ariaLabel="Setup instructions"
      />
    </div>
  );
}
