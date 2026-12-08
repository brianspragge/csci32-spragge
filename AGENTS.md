# AGENTS.md

Guidance for agents working in this repository.

## Overview

Turborepo monorepo for the **VimCats** project (CSCI 32 coursework). It contains one
Next.js app and several shared packages. All source is TypeScript.

**Keep this file current.** When a change affects anything documented here — routes,
exports, layout, tooling, conventions, or gotchas — update this file in the same change.

## Toolchain

- **Monorepo:** Turborepo 2.x, Yarn 1.22.22 workspaces (pinned via `devEngines`)
- **Runtime:** Node >= 22
- **Framework:** Next.js 15.5 (App Router), React 19
- **Styling:** Tailwind CSS v4 (no `tailwind.config` file; theme lives in CSS)
- **Lint/format:** ESLint 9 flat config, Prettier 3
- **Type checking:** `tsc --noEmit` per package
- **No test runner is configured.** Do not assume one exists; verify manually or ask.

## Layout

```
apps/
  vimcats/            Next.js app (App Router, React 19, Tailwind v4)
packages/
  ui/                 @repo/ui        React component library
  math/               @repo/math      utility functions
  eslint-config/      @repo/eslint-config
  tailwind-config/    @repo/tailwind-config   shared Tailwind theme tokens
  typescript-config/  @repo/typescript-config
```

Workspaces are `apps/*` and `packages/*` (root `package.json`).

### `apps/vimcats` routes

- `/` — auth-aware redirect: `/dashboard` when signed in, otherwise `/landing`
- `/landing` — public start page with the VimCats hero and links to each feature
- `/welcome` — sign in / sign up page
- `/dashboard` — authenticated dashboard; signed-out visitors are redirected to `/welcome`
- `/button` — `@repo/ui/button` showcase
- `/input` — controlled input showcase
- `/posts` — post feed backed by the backend GraphQL API: search, sorting, pagination, a post composer and comment form for signed-in users, and a detail dialog
- `/games/random-number-guesser` — game using `@repo/math/getRandomInt`

Navigation lives in `apps/vimcats/src/components/SiteHeader.tsx`, which wraps
`@repo/ui/header` and adds an auth-aware account link. Each page renders it directly;
`apps/vimcats/src/app/nav-links.ts` is the single source of route labels. `useAuth` keeps a
module-level cached user snapshot so remounting the header during navigation does not
briefly fall back to the signed-out link.

Interactive components begin with `'use client'` (e.g. `input/page.tsx`, the game files).

### `@repo/ui` exports

Subpath exports map directly to `src/` files: `button`, `card`, `cat`, `code`, `header`,
`input`, `page`, `size`, `variant`, plus `styles.css` (built to `dist/index.css`).

- Every `@repo/ui` component is a **named** export.
- `Page` (`@repo/ui/page`) is the shared page shell: a full-height centered column with a
  `max-w-3xl p-24` `<main>`. Wrap each route's content in it instead of repeating wrapper
  divs.
- The base `bg-eggshell-200` and `font-sans` live once on `<body>` in
  `apps/vimcats/src/app/layout.tsx`; do not re-add them per page.
- UI props are driven by the `Size` and `Variant` enums; Tailwind class strings are
  produced by helper functions in `size.ts`, `variant.ts`, and `tokens.ts` rather than
  inline ternaries. Follow that pattern when adding components.
- Theme colors (e.g. `deep-crimson-500`, `baltic-blue-500`, `olive-leaf-500`,
  `eggshell-200`, `sand-dune-50`) are defined in
  `packages/tailwind-config/shared-styles.css` under `@theme`.

## Commands

Run from the repo root:

```sh
yarn build        # turbo run build
yarn dev          # turbo run dev
yarn lint         # turbo run lint
yarn check-types  # turbo run check-types
yarn format       # prettier --write "**/*.{ts,tsx,md}"
```

Target a single workspace with a filter:

```sh
yarn turbo run build --filter=vimcats
yarn turbo run dev --filter=vimcats
```

Build order is handled by `turbo.json`: `build` and `check-types` depend on their
dependencies (`^build`, `^check-types`). `@repo/ui` must build before the app consumes it,
so prefer the turbo tasks over running `next build` in isolation.

After changes, run `yarn lint` and `yarn check-types` to verify.

## Conventions

- **Formatting (Prettier):** no semicolons, single quotes, 2-space indent, no tabs.
- **EditorConfig:** LF line endings, UTF-8, trailing whitespace trimmed, final newline.
  Markdown keeps trailing whitespace.
- **No comments in source** unless explicitly requested.
- Keep helper logic in named functions (see `packages/ui/src/variant.ts`) rather than
  inline.
- New shared code belongs in a `@repo/*` package, not duplicated in the app.

## Known gotchas

- `@repo/ui` subpath exports for `.tsx` files must be listed explicitly; the `./*`
  wildcard only resolves `.ts` (e.g. `./page` → `./src/page.tsx`).
- `@repo/ui` `files` ships `dist`, but its `exports` point at `src/*`. The app relies on
  this workspace setup; a plain publish would break the pointed-at files.
- `@repo/ui` styles are a separate build step (`tailwindcss -i ./src/styles.css -o
./dist/index.css`). Run `yarn build` in the package after editing `styles.css`.
- README.md is largely the stock Turborepo starter and uses `docs`/`web` names that do not
  exist here; the real app is `vimcats`.

## Review backlog

Findings from the 2026-12-08 review. Work top to bottom, one item per commit, and move
the `NEXT` pointer in the same commit that completes an item. **Delete an item from this
list once it is completed**; gaps in the numbering are fine. Items marked `(with N)` are
dependent and may share that commit.

`NEXT <- 1`

### Priority 0

- [ ] **1. Reproducible backend build and Prisma client.** Register Fastify plugins
      statically instead of runtime autoload (the built `dist/` has no `plugins/`), add a
      `start` script and `PORT`/`HOST` support, add `prisma generate` plus a database
      package `build` script, and point seeders at the generated client instead of the
      stale `@prisma/client`. Verify a clean build runs.
- [ ] **2. Make seeding safe.** `seed.ts` deletes every post/comment and creates known
      passwords; make reset opt-in, pick the author deterministically, and document the
      default credentials. Clean up junk users (`user_id: ""`, `poop`) in the same pass.
- [ ] **3. Author search.** The page promises author search but the query searches only
      title/body. Extend the filter or fix the placeholder.
- [ ] **4. Harden JWT verification.** Verify with `PUBLIC_KEY` and check `aud`/`iss` in
      both the auth checker and `getDecodedToken`; share one verifier.
      `packages/jwt/verify.js` shows the intended behavior.
- [ ] **5. Stop exposing author emails.** `findManyPosts` is public but `Post.author`
      selects and exposes `email`. Use a public author type/select and update codegen.

### Priority 1

- [ ] **6. User listing safety and sorting.** (with 7) `findManyUsers` selects every
      column including `passwordHash`; `sortColumn` is declared as `String` but typed as
      a union, so any field is accepted. Add a safe `select` and a real sort enum.
- [ ] **7. Bound read sizes.** Cap `take`/validate `skip` in user/post services, and stop
      including unbounded comment lists in the feed.
- [ ] **8. Rate limiting and server-side validation.** Rate-limit `signIn`/`signUp`;
      validate non-empty title/body/comment and password/email rules server-side.
- [ ] **9. One Prisma client, fewer queries.** `RoleResolver` creates its own client;
      `User.role` / `Role.permissions` are N+1. Use `ctx.prisma` and include or batch
      relations.
- [ ] **10. Client auth cleanup.** Guard `JSON.parse` of `authUser`, remove the
      `console.log` of auth results (tokens), and confirm GraphiQL is off in production.
- [ ] **11. Database indexes.** Add a migration for `Post.createdAt`, `Post.authorId`,
      and `Comment.postId`; consider a trigram index for search.
- [ ] **12. Comment authorship and editing.** `Comment` has no author, so comments cannot
      be attributed or edited. Needs a schema/migration decision.
- [ ] **13. Game settings validation.** Reject empty/zero/negative ranges, `low >= high`,
      and bad guess counts; guard `getRandomInt`.
- [ ] **14. Drop the redundant `RolePermission` unique.** The composite primary key
      already covers it.

### Priority 2

- [ ] **15. Responsive header and page.** (with 16) `Header` does not wrap and now has six
      links; `Page` uses `p-24`. Add wrapping and responsive padding.
- [ ] **16. Client-side navigation.** Header links render as plain `<a>` through
      `Button href`, causing full reloads. Add Link support.
- [ ] **17. Input contrast.** Typed text uses `*-300` colors on a light background.
      Darken it.
- [ ] **18. Modal accessibility and deep links.** Add focus trap/scroll lock now; decide
      separately whether search/sort/page/detail should live in the URL.
- [ ] **19. Small a11y fixes.** Pagination needs `aria-disabled`; game and input-demo
      fields need labels.
- [ ] **20. Remove the `Button` type trap.** `type` defaults to `button`, which silently
      breaks form buttons. Make it required or default to `submit`.
- [ ] **21. Update metadata.** The layout description does not mention posts.

### Priority 3

- [ ] **22. Quality gates.** (with 23) Fix `@repo/ui` lint warnings, add backend lint, add
      `check-types` to `csci32-database`/`jwt`/`math`, and align TypeScript versions.
- [ ] **23. Package scripts audit.** Ensure each package participates in
      `lint`/`check-types`, or documents why not.
- [ ] **24. Repo hygiene.** Untrack the committed `node_modules` files; keep `tags` out
      of the workspace.
- [ ] **25. Docs.** Add the backend to this file, replace the stock `README.md`, and add
      `.env.example`.
- [ ] **26. CI and codegen.** Add a workflow that installs, generates Prisma, checks
      types/lint, and builds; make the codegen schema URL configurable.
- [ ] **27. Layering cleanup.** `PostService`/`UserService` import resolver input types;
      move shared enums to a domain module. Remove dead `@repo/ui` exports.
