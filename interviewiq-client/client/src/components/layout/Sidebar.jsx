import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  History,
  User,
  Trophy,
} from "lucide-react";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/categories", label: "New Interview", icon: BookOpen },
  { to: "/history", label: "History", icon: History },
  { to: "/profile", label: "Profile", icon: User },
];

const Sidebar = () => {
  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col gap-1 border-r border-border bg-card/40 p-4">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-primary/15 text-primary"
                : "text-text/60 hover:bg-card hover:text-text"
            }`
          }
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}

      <div className="mt-auto flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-text/60">
        <Trophy size={16} className="text-warning" />
        Keep your streak alive!
      </div>
    </aside>
  );
};

export default Sidebar;
