import { NavLink } from "react-router-dom";
import { LayoutDashboard, Ticket, PlusCircle, Users, Rocket, Server, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import Logo from "./Logo";

const links = [
  { to: "/",             label: "Dashboard",     icon: LayoutDashboard },
  { to: "/tickets",      label: "Tickets",       icon: Ticket },
  { to: "/tickets/new",  label: "Create Ticket", icon: PlusCircle },
  { to: "/users",        label: "Users",         icon: Users },
  { to: "/deployments",  label: "Deployments",   icon: Rocket },
  { to: "/environments", label: "Environments",  icon: Server },
];

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={`relative z-40 hidden md:flex shrink-0 flex-col border-r border-slate-200 bg-white py-4 transition-all duration-300 dark:border-slate-800 dark:bg-slate-900 ${
        collapsed ? "w-[72px] px-2" : "w-64 px-4"
      }`}
    >
      {/* Floating Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3.5 top-[26px] z-50 grid h-7 w-7 place-items-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:text-accent dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-accent"
        title={collapsed ? "Show side menu" : "Hide side menu"}
      >
        {collapsed ? <PanelLeftOpen size={14} /> : <PanelLeftClose size={14} />}
      </button>

      {/* Logo area */}
      <div className={`mb-8 flex items-center transition-all ${collapsed ? "justify-center" : "justify-between pr-2"}`}>
        <Logo small={collapsed} />
      </div>

      <nav className="flex flex-1 flex-col gap-1.5 overflow-visible">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-lg py-2.5 transition-all ${
                collapsed ? "justify-center px-0" : "px-3"
              } ${
                isActive
                  ? "bg-accent/10 text-accent"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              }`
            }
          >
            <Icon size={20} className="shrink-0" />
            {!collapsed && <span className="text-sm font-medium">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Branding */}
      <div className={`mt-auto pt-4 border-t border-slate-200 dark:border-slate-800 ${collapsed ? "text-center" : "pl-2"}`}>
        {collapsed ? (
          <span className="text-xs font-bold text-slate-400">LS</span>
        ) : (
          <div className="text-xs text-slate-500 dark:text-slate-400 leading-tight">
            Built by<br />
            <span className="font-semibold text-slate-700 dark:text-slate-200">Lakshaya Sharma</span>
          </div>
        )}
      </div>
    </aside>
  );
}
