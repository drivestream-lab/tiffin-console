# As-Built — {{ cookiecutter.portal_name }}

Live vs deferred, verification per feature. **Update in the same PR as behavior
changes.** Verification rows must match `tests/README.md`.

| Capability | Status | Verification |
|---|---|---|
| Session login/logout (AUTH_MODE={{ cookiecutter.auth_mode }}) | ✅ chassis | `tests/verify/01-login-status-page.md` |
| System status page (hello world / exemplar) | ✅ chassis | `tests/verify/01-login-status-page.md` |
| BFF exemplar route (`{{ cookiecutter.upstream_service_name }}/status`) | ✅ chassis | unit + verify 01 |
| Health endpoint | ✅ chassis | verify 01 step 6 |

_No product features yet — chassis only._
