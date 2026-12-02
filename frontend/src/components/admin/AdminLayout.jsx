import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  CalendarDays,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  PanelLeftClose,
  Settings,
  Users,
  X,
} from "lucide-react";
import Logo from "../layout/Logo.jsx";
import { Avatar } from "./AdminUI.jsx";
import { useAdminAuth } from "../../context/AdminAuthContext.jsx";
import { useAdminData } from "../../context/AdminDataContext.jsx";

const navItems = [
  { to: "/admin", end: true, label: "Overview", icon: LayoutDashboard },
  { to: "/admin/bookings", label: "Bookings", icon: CalendarDays },
  { to: "/admin/stays", label: "Stays", icon: Home },
  { to: "/admin/guests", label: "Guests", icon: Users },
  { to: "/admin/messages", label: "Messages", icon: MessageSquare },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

function NavLinks({ onNavigate, collapsed }) {
  const { unreadMessages } = useAdminData();

  return (
    <nav className="flex flex-col gap-1.5 px-3 py-4">
      {navItems.map(({ to, end, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          title={collapsed ? label : undefined}
          className={({ isActive }) =>
            `group flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[13px] font-medium transition ${
              isActive
                ? "bg-brand/15 text-cream ring-1 ring-inset ring-brand/35"
                : "text-cream/62 hover:bg-white/[0.05] hover:text-cream"
            } ${collapsed ? "lg:justify-center lg:px-0" : ""}`
          }
        >
          <Icon size={17} strokeWidth={1.8} className="shrink-0" />
          <span className={collapsed ? "lg:hidden" : ""}>{label}</span>
          {label === "Messages" && unreadMessages > 0 ? (
            <span
              className={`ml-auto inline-flex min-w-[20px] items-center justify-center rounded-full bg-gold px-1.5 py-0.5 text-[10px] font-bold leading-none text-forest ${
                collapsed ? "lg:ml-0 lg:hidden" : ""
              }`}
            >
              {unreadMessages}
            </span>
          ) : null}
        </NavLink>
      ))}
    </nav>
  );
}

function SidebarContent({ collapsed, onCollapse, onNavigate }) {
  const { user, logout } = useAdminAuth();
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col">
      <div
        className={`flex items-center gap-3 border-b border-white/[0.08] px-5 py-5 ${
          collapsed ? "lg:justify-center lg:px-3" : "justify-between"
        }`}
      >
        <Logo tone="light" className={collapsed ? "lg:scale-[0.88]" : ""} />
        {onCollapse ? (
          <button
            type="button"
            onClick={onCollapse}
            className="hidden h-8 w-8 items-center justify-center rounded-md text-cream/55 transition hover:bg-white/[0.06] hover:text-cream lg:inline-flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <PanelLeftClose
              size={17}
              className={collapsed ? "rotate-180 transition-transform" : "transition-transform"}
            />
          </button>
        ) : null}
      </div>

      <div className="flex-1 overflow-y-auto">
        <p
          className={`px-6 pt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/35 ${
            collapsed ? "lg:hidden" : ""
          }`}
        >
          Workspace
        </p>
        <NavLinks onNavigate={onNavigate} collapsed={collapsed} />
      </div>

      <div className="border-t border-white/[0.08] p-3">
        <div
          className={`flex items-center gap-3 rounded-[10px] px-3 py-3 ${
            collapsed ? "lg:justify-center lg:px-0" : ""
          }`}
        >
          <Avatar
            name={user?.name}
            className="bg-gold/20 text-cream/80"
            size="sm"
          />
          <div className={collapsed ? "min-w-0 flex-1 lg:hidden" : "min-w-0 flex-1"}>
            <p className="truncate text-[12px] font-medium text-cream">
              {user?.name}
            </p>
            <p className="truncate text-[10px] uppercase tracking-[0.12em] text-cream/45">
              {user?.role}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            navigate("/admin/login", { replace: true });
          }}
          className={`mt-1 flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-[12px] font-medium text-cream/55 transition hover:bg-white/[0.05] hover:text-cream ${
            collapsed ? "lg:justify-center lg:px-0" : ""
          }`}
        >
          <LogOut size={16} />
          <span className={collapsed ? "lg:hidden" : ""}>Sign out</span>
        </button>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user } = useAdminAuth();
  const { unreadMessages } = useAdminData();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="admin-theme min-h-screen bg-sand font-sans text-pine">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>

      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden border-r border-white/[0.06] bg-forest lg:flex lg:flex-col ${
          collapsed ? "lg:w-[84px]" : "lg:w-[256px]"
        }`}
      >
        <SidebarContent
          collapsed={collapsed}
          onCollapse={() => setCollapsed((value) => !value)}
        />
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-forest/45"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="absolute inset-y-0 left-0 w-[280px] max-w-[88vw] bg-forest shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
              className="absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-md text-cream/60 hover:bg-white/[0.06] hover:text-cream"
            >
              <X size={18} />
            </button>
            <SidebarContent
              collapsed={false}
              onNavigate={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      ) : null}

      <div className={collapsed ? "lg:pl-[84px]" : "lg:pl-[256px]"}>
        <header className="sticky top-0 z-30 border-b border-line bg-cream/92 backdrop-blur-md">
          <div className="flex h-[64px] items-center gap-4 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-pine/70 hover:bg-sand lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </button>

            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[15px] font-bold leading-tight tracking-[0.01em] text-forest">
                Ubuntu Residence
              </p>
              <p className="mt-0.5 truncate text-[11px] uppercase tracking-[0.15em] text-pine/55">
                Admin workspace
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <NavLink
                to="/admin/messages"
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-pine/70 transition hover:border-pine/30 hover:text-forest"
                aria-label="Open messages"
              >
                <Bell size={16} />
                {unreadMessages > 0 ? (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-clay px-1 text-[9px] font-bold text-white">
                    {unreadMessages}
                  </span>
                ) : null}
              </NavLink>
              <div className="hidden items-center gap-2.5 rounded-full border border-line bg-white py-1 pl-1 pr-3 sm:flex">
                <Avatar name={user?.name} size="sm" />
                <span className="max-w-[140px] truncate text-[12px] font-medium text-pine">
                  {user?.name}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main id="admin-main" className="px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
          <div className="mx-auto w-full max-w-[1480px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
