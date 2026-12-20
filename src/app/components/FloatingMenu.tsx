"use client";
import { useRef, type JSX } from "react";
import Link from "next/link";

interface Route {
  path: string;
  label: string;
  className: string;
}

const routes: Route[] = [
  {
    path: "/",
    label: "Home - 151 Original Pokémons",
    className: "text-red-500",
  },
  {
    path: "/subtype",
    label: "Subtypes",
    className: "text-green-500",
  },
  {
    path: "/art",
    label: "Explore by Artist",
    className: "text-green-500",
  },
  {
    path: "/bones",
    label: "Bone Club - Cubones & Marowaks",
    className: "text-amber-500",
  },
  { path: "/charizard", label: "Charizards", className: "text-orange-500" },
  { path: "/lucario", label: "Riolus & Lucarios", className: "text-cyan-500" },
  { path: "/mewtwo", label: "Mewtwos", className: "text-purple-500" },
  { path: "/pikachu", label: "Pikachus", className: "text-yellow-400" },
  { path: "/psyduck", label: "Psyducks", className: "text-yellow-500" },
  {
    path: "/sudowoodo",
    label: "Bonsly & Sudowoodo",
    className: "text-stone-500",
  },
  {
    path: "/toto",
    label: "Totodile Evolution Line",
    className: "text-blue-500",
  },
];

export const FloatingMenu = (): JSX.Element => {
  const menu = useRef<HTMLDetailsElement>(null);

  return (
    <details ref={menu} className="group fixed bottom-4 right-4 z-50">
      <summary
        aria-label="Toggle navigation menu"
        aria-controls="floating-navigation"
        className="list-none cursor-pointer bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-800 rounded-full p-4 shadow-lg hover:opacity-90 transition-opacity [&::-webkit-details-marker]:hidden"
      >
        <svg
          aria-hidden="true"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path className="group-open:hidden" d="M3 6h18M3 12h18M3 18h18" />
          <path className="hidden group-open:block" d="M18 6 6 18M6 6l12 12" />
        </svg>
      </summary>
      <nav
        id="floating-navigation"
        aria-label="Site Navigation"
        className="absolute bottom-16 right-0 w-80 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto bg-white dark:bg-slate-700 rounded-lg shadow-xl py-3"
      >
        <h3 className="text-slate-800 dark:text-slate-100 font-medium p-4">
          Pages
        </h3>
        <ul>
          {routes.map((route) => (
            <li key={route.path}>
              <Link
                href={route.path}
                prefetch={false}
                className="block px-4 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
                onClick={() => menu.current?.removeAttribute("open")}
              >
                <span
                  className={`${route.className} text-slate-800 dark:text-slate-100`}
                >
                  {route.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
};
