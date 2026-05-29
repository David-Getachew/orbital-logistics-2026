import { NavLink } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-2.5 flex items-center gap-6 shadow-sm">
      <div className="flex items-center gap-2 mr-2">
        <svg width="18" height="18" viewBox="0 0 32 32" fill="none" className="shrink-0">
          <circle cx="16" cy="16" r="12" stroke="#d97706" strokeWidth="1.5" opacity="0.5" />
          <circle cx="16" cy="16" r="7" stroke="#f59e0b" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="3" fill="#d97706" />
        </svg>
        <span className="text-xs font-semibold text-slate-500 tracking-widest uppercase">
          Orbital Logistics
        </span>
      </div>

      <div className="flex items-center gap-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `text-xs font-semibold px-3 py-1.5 rounded-sm transition-all duration-150 ${
              isActive
                ? 'text-white gold-gradient shadow-sm'
                : 'text-slate-600 hover:text-amber-700 hover:bg-amber-50'
            }`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/docs"
          className={({ isActive }) =>
            `text-xs font-semibold px-3 py-1.5 rounded-sm transition-all duration-150 ${
              isActive
                ? 'text-white gold-gradient shadow-sm ring-2 ring-amber-500 ring-offset-1'
                : 'text-slate-600 hover:text-amber-700 hover:bg-amber-50'
            }`
          }
        >
          Docs
        </NavLink>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-600" />
        </span>
        <span className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase">
          LEO Economy · 2026
        </span>
      </div>
    </nav>
  );
}
