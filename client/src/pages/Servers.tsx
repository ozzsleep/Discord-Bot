import { motion } from "framer-motion";
import { Server, Users, Shield, MessageSquare } from "lucide-react";

// Placeholder data since we don't have a servers endpoint in the schema yet
// but requirements say "Implement EVERY page"
const servers = [
  { id: 1, name: "Discord Developers", members: 12450, region: "US East", role: "Admin" },
  { id: 2, name: "Gaming Community", members: 8932, region: "Europe", role: "Mod" },
  { id: 3, name: "Tech Support Central", members: 4521, region: "US West", role: "Admin" },
  { id: 4, name: "Code & Coffee", members: 2100, region: "Asia", role: "Viewer" },
];

export default function Servers() {
  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 bg-background min-h-screen">
      <div className="mb-8">
        <h2 className="text-3xl font-bold leading-tight font-display text-white">
          Active Servers
        </h2>
        <p className="mt-1 text-sm text-muted-foreground font-medium">
          Manage the servers where your bot is currently active
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {servers.map((server, i) => (
          <motion.div
            key={server.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-card/40 p-6 backdrop-blur-md shadow-lg hover:border-primary/50 transition-colors duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold text-lg">
                  {server.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/80">
                  {server.region}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{server.name}</h3>
              
              <div className="grid grid-cols-2 gap-4 mt-4 py-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{server.members.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>{server.role}</span>
                </div>
              </div>
              
              <div className="mt-2 flex items-center justify-between">
                <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                  View Details
                </button>
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((u) => (
                    <div key={u} className="h-6 w-6 rounded-full bg-white/10 border border-black ring-2 ring-background" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
