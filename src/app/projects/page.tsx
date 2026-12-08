import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="orb absolute -right-16 top-20 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl" />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(70%_55%_at_50%_20%,#000,transparent)]" />
      </div>

      <div className="mx-auto max-w-5xl px-6 py-20">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Selected work
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Projects that bring <span className="text-gradient">ideas to life</span>
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-600">
            A selection of cloud platforms, software, and practical tools I’ve
            designed or built. Each project includes a quick overview, its
            focus, and the technologies behind it.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-2 text-sm font-medium text-zinc-700 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-blue-500" aria-hidden="true" />
            {projects.length} projects
          </p>
        </header>

        <div className="mt-12 grid gap-6">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group rounded-3xl border border-zinc-200/80 bg-white/85 p-6 shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-xl sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                    {project.category}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                    <span className="mr-3 font-mono text-base font-medium text-zinc-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {project.title}
                  </h2>
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                  >
                    View project <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>

              <p className="mt-5 max-w-3xl leading-7 text-zinc-600">
                {project.description}
              </p>

              <div className="mt-7 grid gap-7 border-t border-zinc-200 pt-6 sm:grid-cols-[1fr_auto]">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Project highlights
                  </h3>
                  <ul className="mt-3 grid gap-2 text-sm leading-6 text-zinc-600">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sm:max-w-xs">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Technologies
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800 ring-1 ring-inset ring-blue-100"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
