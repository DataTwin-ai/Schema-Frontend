# Schema Generator (retired)

This wizard is retired (December 2026). Its class prompt editor and version views now live in the
DataTwin admin console (`darp-v2`, `apps/web/admin-web`, page `/platform/knowledge-templates`):
draft, diff, roll back, golden run and publish of prompt templates and knowledge.

The app now serves one page that points there. Set `NEXT_PUBLIC_ADMIN_CONSOLE_URL` (the admin
console's address, without a trailing path) for the page to link to it; without it the page names
the path. The wizard's components, services and fixtures stay in `src/` for reference and are not
reachable; delete them when nothing needs them.

Tracked in darp-v2 as Process Logic package `pl-p5-10` (Retire the Schema-Frontend wizard).
