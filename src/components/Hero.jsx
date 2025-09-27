export default function Hero() {
  return (
    <header className="relative overflow-hidden pb-16 pt-20 sm:pt-24">
      <div className="absolute -top-24 right-[-10%] h-72 w-72 rounded-full bg-brand-400/20 blur-3xl"></div>
      <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-brand-600/10 blur-3xl"></div>

      <div className="mx-auto max-w-6xl px-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-brand-600 text-white grid place-items-center text-lg font-bold">E</div>
            <span className="text-xl font-semibold">Emp Portal</span>
          </div>
          <a href="https://react.dev" target="_blank" rel="noreferrer" className="btn-ghost">Docs</a>
        </nav>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
              Manage employees with elegance and speed
            </h1>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              Add, find, update, and delete employees through a simple, beautiful interface powered by your Spring Boot API.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#add" className="btn-primary">Add Employee</a>
              <a href="#find" className="btn-ghost">Find by ID</a>
            </div>
          </div>

          <div className="card p-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 p-4 text-white">
                <div className="text-3xl font-bold">+ Add</div>
                <div className="text-sm opacity-90 mt-1">Create employee</div>
              </div>
              <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-4">
                <div className="text-3xl font-bold">Find</div>
                <div className="text-sm opacity-80 mt-1">Get by ID</div>
              </div>
              <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-4">
                <div className="text-3xl font-bold">Edit</div>
                <div className="text-sm opacity-80 mt-1">Update/Delete</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              All operations map directly to your REST endpoints.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}