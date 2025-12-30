import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Settings, 
  Activity, 
  Terminal, 
  Users,
  Bot
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Logs', href: '/logs', icon: Terminal },
  { name: 'Servers', href: '/servers', icon: Users },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
      <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-white/10 bg-card/50 backdrop-blur-xl px-6 pb-4">
        <div className="flex h-24 shrink-0 items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-primary to-violet-600 p-2.5 shadow-lg shadow-primary/20">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-display text-white tracking-tight">BotControl</h1>
            <p className="text-xs text-muted-foreground">Admin Dashboard</p>
          </div>
        </div>
        
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-2">
                {navigation.map((item) => {
                  const isActive = location === item.href;
                  return (
                    <li key={item.name}>
                      <Link 
                        href={item.href}
                        className={cn(
                          "group flex gap-x-3 rounded-xl p-3 text-sm font-semibold leading-6 transition-all duration-200",
                          isActive
                            ? "bg-primary/10 text-primary shadow-sm ring-1 ring-inset ring-primary/20"
                            : "text-muted-foreground hover:bg-white/5 hover:text-white"
                        )}
                      >
                        <item.icon
                          className={cn(
                            "h-5 w-5 shrink-0 transition-colors",
                            isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
                          )}
                          aria-hidden="true"
                        />
                        {item.name}
                        {isActive && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary),0.5)]" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
            
            <li className="mt-auto">
              <div className="rounded-xl bg-gradient-to-br from-violet-500/10 to-primary/10 border border-primary/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <div className="absolute inset-0 h-2 w-2 rounded-full bg-emerald-500 blur-sm animate-pulse" />
                  </div>
                  <span className="text-xs font-medium text-emerald-400">System Operational</span>
                </div>
                <div className="mt-3 h-1 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-full bg-emerald-500/50 animate-progress origin-left" />
                </div>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
