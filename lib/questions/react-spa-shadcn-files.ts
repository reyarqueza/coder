export type StarterFileSpec = { path: string; content: string };

/** Shared shadcn-style Card files seeded with every React SPA category question (no Tailwind required). */
export const REACT_SPA_SHADCN_FILES: StarterFileSpec[] = [
  {
    path: "my-app/vite.config.js",
    content: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
`,
  },
  {
    path: "my-app/src/lib/utils.js",
    content: `export function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}
`,
  },
  {
    path: "my-app/src/components/ui/card.jsx",
    content: `import { cn } from '@/lib/utils';

export function Card({ className, ...props }) {
  return <div className={cn('card', className)} {...props} />;
}

export function CardHeader({ className, ...props }) {
  return <div className={cn('card-header', className)} {...props} />;
}

export function CardTitle({ className, ...props }) {
  return <div className={cn('card-title', className)} {...props} />;
}

export function CardDescription({ className, ...props }) {
  return <div className={cn('card-description', className)} {...props} />;
}

export function CardContent({ className, ...props }) {
  return <div className={cn('card-content', className)} {...props} />;
}

export function CardFooter({ className, ...props }) {
  return <div className={cn('card-footer', className)} {...props} />;
}
`,
  },
  {
    path: "my-app/src/index.css",
    content: `:root {
  --background: #ffffff;
  --foreground: #0a0a0a;
  --card: #ffffff;
  --card-foreground: #0a0a0a;
  --muted: #f5f5f5;
  --muted-foreground: #737373;
  --border: #e5e5e5;
  --radius: 0.625rem;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: system-ui, sans-serif;
  background: var(--background);
  color: var(--foreground);
}

.page {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
}

.product-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
}

.pagination {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.product-image {
  display: block;
  width: 100%;
  height: 8rem;
  margin-bottom: 0.5rem;
  border-radius: calc(var(--radius) - 2px);
  object-fit: cover;
}

.price {
  font-weight: 600;
}

.text-muted {
  font-size: 0.875rem;
  color: var(--muted-foreground);
}

.card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--card);
  color: var(--card-foreground);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.05);
}

.card-header {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem 1rem 0;
}

.card-title {
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;
}

.card-description {
  font-size: 0.875rem;
  color: var(--muted-foreground);
}

.card-content {
  padding: 0 1rem;
}

.card-footer {
  display: flex;
  align-items: center;
  border-top: 1px solid var(--border);
  background: color-mix(in srgb, var(--muted) 50%, transparent);
  padding: 0.75rem 1rem;
  margin-top: auto;
}
`,
  },
];

export function withReactSpaShadcnFiles(
  files: StarterFileSpec[],
): StarterFileSpec[] {
  return [...REACT_SPA_SHADCN_FILES, ...files];
}
