import { NavLink, Outlet } from "react-router";

import { topics } from "../../topics";

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  `block rounded px-3 py-1.5 text-sm ${isActive ? "bg-blue-100 font-bold text-blue-900" : "hover:bg-gray-100"}`;

export function Layout() {
  return (
    <div className="flex min-h-screen">
      <nav className="w-60 shrink-0 border-r border-gray-200 p-4">
        <NavLink to="/" end className="mb-4 block text-lg font-bold">
          React Sandbox
        </NavLink>
        <ul className="space-y-1">
          {topics.map((topic) => (
            <li key={topic.slug}>
              <NavLink to={`/topics/${topic.slug}`} className={linkClassName}>
                {topic.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <main className="min-w-0 flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
