# AI Rules and Tech Stack Guide

This document defines how AI assistants and contributors should extend this codebase: what the stack is, and which libraries to use for common tasks. Keep changes simple, consistent, and maintainable.

## Tech Stack (overview)
- Build tooling: Vite + TypeScript + ESLint
- Frontend: React 18 with React Router (routes live in src/App.tsx)
- Styling: Tailwind CSS; utility helpers with clsx, tailwind-merge, and class-variance-authority (CVA)
- UI components: shadcn/ui (Radix UI primitives) stored under src/components/ui
- Icons: lucide-react
- Animations: framer-motion (with PageTransition/AnimatedRoutes helpers)
- Forms & validation: react-hook-form + zod + @hookform/resolvers
- Data fetching & caching: @tanstack/react-query
- Backend & auth (if used): Supabase (@supabase/supabase-js) helpers under src/integrations/supabase
- Extras: recharts (charts), embla-carousel-react (carousels), date-fns (dates), sonner/shadcn toast (notifications)

## Rules: What libraries to use for what

### UI, Styling, and Components
- Use Tailwind CSS for all styling. Prefer utility classes over custom CSS.
- Reuse shadcn/ui components from src/components/ui whenever possible. Do not edit those generated files; if customization is needed, create a new wrapper component under src/components/.
- Use the cn helper from src/lib/utils.ts for className composition; prefer clsx + tailwind-merge via cn instead of string concatenation.
- For icons, always use lucide-react.

### Routing and Layout
- Keep all routes in src/App.tsx (as the single source of truth).
- For route transitions, use the existing PageTransition and AnimatedRoutes components (framer-motion).

### Forms and Validation
- Use react-hook-form for all forms.
- Define schemas with zod and hook them into react-hook-form via @hookform/resolvers/zod.
- Keep form components small and reusable; place shared inputs in src/components/.

### Data Fetching and Server State
- Use @tanstack/react-query for any async calls that fetch or mutate server state (caching, retries, loading/error states).
- Fetch directly (fetch/axios) only for trivial, one-off local effects; otherwise, standardize on react-query hooks.
- Co-locate query/mutation hooks with their feature or under a dedicated hooks/ folder if shared.

### Notifications and Toasts
- Prefer shadcn/ui’s toast (use-toast from src/components/ui/use-toast.ts) for app notifications.
- Only use sonner for global, cross-route ephemeral notifications if there’s a clear need; do not mix both in the same feature.

### Animations
- Use framer-motion for animations and micro-interactions.
- Keep animations subtle and performance-friendly; reuse motion utilities/components where available.

### Dates and Utilities
- Use date-fns for date formatting, parsing, and manipulation.
- Avoid adding new date libraries.

### Charts and Data Visualization
- Use recharts for charts. Keep chart components focused and configurable via props.

### Carousels/Sliders
- Use embla-carousel-react for carousels and sliders. Encapsulate carousel logic in a small component in src/components/.

### Backend, Auth, and Data
- Use Supabase via @supabase/supabase-js. Leverage the client in src/integrations/supabase/client.ts.
- Keep Supabase-related types in src/integrations/supabase/types.ts.
- If new environment variables are needed, document them in README.md and .env.example (create .env.example if missing).

### Project Structure and Conventions
- Pages live in src/pages/. Components live in src/components/. Directory names are lower-case.
- Keep file sizes small; create new components/hooks instead of growing large files.
- Use TypeScript everywhere (.ts/.tsx). Export typed props and return types.
- Favor composition and small, focused components over deep inheritance or complex abstractions.

### Dependency and Consistency Rules
- Before adding a dependency, check package.json for an existing solution. Reuse what’s installed (e.g., recharts, embla, date-fns).
- Prefer shadcn/ui and Radix primitives for UI. Do not add overlapping UI kits.
- Do not modify files under src/components/ui directly; wrap them.
- Keep implementations minimal—no overengineering, and only add what the feature actually needs.

## Implementation Checklist
- Add new UI as small components in src/components/, and wire them on the relevant page in src/pages/.
- Keep routes updated in src/App.tsx.
- Use Tailwind consistently; prefer cn() for className merging.
- Forms: react-hook-form + zod; Data: react-query; Animations: framer-motion; Icons: lucide-react.
- Notifications: shadcn/ui toast by default.
- If a feature needs auth or database access, use Supabase utilities from src/integrations/supabase.