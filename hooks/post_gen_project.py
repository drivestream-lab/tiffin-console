#!/usr/bin/env python3
"""Post-generation hook: format-normalize and print the day-one runbook."""

import shutil
import subprocess

PORTAL = "{{ cookiecutter.portal_name }}"
AUTH_MODE = "{{ cookiecutter.auth_mode }}"
PORT = "{{ cookiecutter.default_port }}"

# Normalize formatting so `make check` passes without `make format`
# (analogue of the black step in python-fastapi-foundation).
npx = shutil.which("npx")
if npx:
    subprocess.run(
        [npx, "--yes", "prettier@^3", "--write", ".", "--log-level", "warn"],
        check=False,
    )
else:
    print("Note: npx not on PATH — run `npm run format` after `make setup`.")

print(f"""
✓ {PORTAL} portal chassis generated (auth_mode={AUTH_MODE}).

Next steps:
  cd {PORTAL}
  npm install
  make check && make test    # green immediately
  cp .env.example .env
  npm run dev                # default port {PORT}; if it hops, match UPSTREAM_BASE_URL

Hello world: sign in (any credentials — dev-stub) and see the System status page
prove session + BFF round-trip + i18n. That page is the living exemplar; copy its
shape for real features. First tasks: real UPSTREAM_BASE_URL, real AUTH_MODE.

Harness (rules submodule + skills) is wired by launchpad, not by hand:
  launchpad sync-harness-app --repo {PORTAL} --apply
""")
