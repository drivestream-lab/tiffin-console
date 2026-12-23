# nextjs-bff-foundation

**Cookiecutter chassis for Next.js BFF portals** — implements
[nextjs-bff-rules](../nextjs-bff-rules) the way python-fastapi-foundation
implements python-services-rules. Accelerator and shape, not product decisions.

| | |
|---|---|
| **Template engine** | Cookiecutter |
| **Harness profile** | `frontend` |
| **Stack (fixed by rules)** | Next.js App Router · TypeScript · Tailwind v4 · TanStack Query · Pino |
| **Pairs with** | nextjs-bff-rules · prayog-skills · launchpad |

## What the chassis guarantees

1. **Shape** — the rules' layout (`app/` · `components/` · `lib/` · `data/locales/` ·
   `tests/unit|verify` · `docs/specification/`), BFF routes organized by upstream
   service name, org make-verbs (`setup/check/test/dev/build`), harness envelope.
2. **A working hello world, not a gimmick** — a real authenticated **System status
   page**: server-side session guard, httpOnly cookie login, BFF round-trip via
   `authFetch` + TanStack Query to an exemplar route handler (Pino child logger,
   correlation id, error mapping), design tokens, i18n catalogs. It is
   simultaneously the setup-verification tool and the living exemplar developers
   copy for real features.
3. **Guardrails wired** — ESLint fence on the server/client boundary
   (`lib/env`, `lib/upstream-fetch` unimportable from client code), no-hardcoded-
   strings via catalogs, day-one-green CI (`lint · types · format · test · build`).

## Options

| Option | Meaning |
|---|---|
| `portal_name`, `portal_description`, `default_port` | Identity |
| `upstream_service_name` | Names the exemplar BFF folder — rename when the canonical name lands in product spec |
| `auth_mode` | `dev-stub` (works before any IdP; NOT production) or `jwt-upstream` |

Deliberately absent: databases/ORMs (a BFF proxies), external auth-provider SDKs
(the rules own auth), product screens (spec → harness).

## Usage

```bash
pip install cookiecutter
cookiecutter gh:{{ '{' }}org{{ '}' }}/nextjs-bff-foundation
```

## Provenance

Config layer reviewed against create-next-app defaults, Blazity next-enterprise,
and ixartz/Next-js-Boilerplate (MIT); constitution layer written from
nextjs-bff-rules. Scaffold fixes happen HERE and overlay into portals via
`launchpad scaffold-app --apply --force`.
