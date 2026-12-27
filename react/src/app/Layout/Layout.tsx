import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useId, useState } from "react";
import { NavLink, Outlet } from "react-router";

import { topics } from "../../topics";

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  `block rounded px-3 py-1.5 text-sm ${isActive ? "bg-blue-100 font-bold text-blue-900" : "hover:bg-gray-100"}`;

const toggleClassName = "rounded p-1 text-gray-600 hover:bg-gray-100";

export function Layout() {
  const [isNavOpen, setIsNavOpen] = useState(true);
  const navId = useId();

  return (
    <div className="flex min-h-screen">
      {/* 閉じても DOM には残し、開くボタンの aria-controls が指す先をなくさない */}
      <nav id={navId} hidden={!isNavOpen} className="w-60 shrink-0 border-r border-gray-200 p-4">
        <div className="mb-4 flex items-center justify-between">
          <NavLink to="/" end className="text-lg font-bold">
            React Sandbox
          </NavLink>
          <button
            type="button"
            aria-label="サイドバーを閉じる"
            aria-expanded
            aria-controls={navId}
            className={toggleClassName}
            onClick={() => setIsNavOpen(false)}
          >
            <PanelLeftClose size={18} aria-hidden />
          </button>
        </div>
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
      {/* 閉じているときは、左上の開くボタンと本文が重ならないよう左の余白を広げる */}
      <main className={`min-w-0 flex-1 p-8 ${isNavOpen ? "" : "pl-16"}`}>
        {!isNavOpen && (
          <button
            type="button"
            aria-label="サイドバーを開く"
            aria-expanded={false}
            aria-controls={navId}
            className={`fixed top-4 left-4 border border-gray-200 bg-white ${toggleClassName}`}
            onClick={() => setIsNavOpen(true)}
          >
            <PanelLeftOpen size={18} aria-hidden />
          </button>
        )}
        <Outlet />
      </main>
    </div>
  );
}
