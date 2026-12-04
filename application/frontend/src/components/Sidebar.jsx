import { NavLink } from "react-router-dom";
import { LayoutDashboard, Ticket, PlusCircle, Users, Rocket, Server } from "lucide-react";
import Logo from "./Logo";

const links = [
  { to: "/",            label: "Dashboard",     icon: LayoutDashboard },
  { to: "/tickets",     label: "Tickets",       icon: Ticket },
  { to: "/tickets/new", label: "Create Ticket", icon: PlusCircle },
  { to: "/users",       label: "Users",         icon: Users },
  { to: "/deployments", label: "Deployments",   icon: Rocket },
  { to: "/environments",label: "Environments",  icon: Server },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:flex">
      <div className="mb-8 px-2"><Logo /></div>
      <nav className="flex flex-1 flex-col gap-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-accent/10 text-accent"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`
            }>
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-4 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        Built by <span className="font-semibold text-slate-700 dark:text-slate-200">Lakshaya Sharma</span>
      </div>
    </aside>
  );
}
