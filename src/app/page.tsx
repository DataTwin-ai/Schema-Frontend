// The Schema Generator wizard is retired (darp-v2 pl-p5-10). Its class prompt editor and version
// views live in the DataTwin admin console (darp-v2 admin-web, Platform > Knowledge and
// templates). The wizard's components stay in the repo, unreachable, until they are deleted.

const ADMIN_CONSOLE_PATH = '/platform/knowledge-templates';

function adminConsoleLink(): string | null {
  const base = (process.env.NEXT_PUBLIC_ADMIN_CONSOLE_URL ?? '').trim().replace(/\/+$/, '');
  return base ? `${base}${ADMIN_CONSOLE_PATH}` : null;
}

export default function Home() {
  const link = adminConsoleLink();
  return (
    <main className="h-screen w-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950 px-6">
      <section className="max-w-lg text-center space-y-4">
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          The Schema Generator is retired
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Class prompts, knowledge and their versions are now edited, compared and published in the
          DataTwin admin console, under Platform, Knowledge and templates.
        </p>
        {link ? (
          <a
            href={link}
            className="inline-block rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900"
          >
            Open the admin console
          </a>
        ) : (
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Open the admin console and go to <code>{ADMIN_CONSOLE_PATH}</code>.
          </p>
        )}
      </section>
    </main>
  );
}
