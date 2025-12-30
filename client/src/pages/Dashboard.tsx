import { useBotStats, useBotLogs } from "@/hooks/use-bot";
import { StatusCard } from "@/components/StatusCard";
import { LogTable } from "@/components/LogTable";
import { 
  Activity, 
  Server, 
  Wifi, 
  Cpu,
  Clock,
  Terminal,
  RefreshCw
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useBotStats();
  const { data: logs, isLoading: logsLoading } = useBotLogs();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'online': return 'text-emerald-400';
      case 'offline': return 'text-rose-400';
      case 'idle': return 'text-amber-400';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold leading-tight font-display text-white">
              System Overview
            </h2>
            <p className="mt-1 text-sm text-muted-foreground font-medium">
              Real-time monitoring and bot statistics
            </p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => refetchStats()}
            className="gap-2 border-white/10 bg-white/5 hover:bg-white/10 hover:text-white"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh Data
          </Button>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          {/* Stats Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <motion.div variants={item}>
              <StatusCard
                title="Status"
                value={stats?.status || "Loading..."}
                icon={Activity}
                className="bg-card/40"
                gradient="from-emerald-500/10 to-emerald-500/5"
                trendUp={stats?.status === 'online'}
              />
            </motion.div>
            
            <motion.div variants={item}>
              <StatusCard
                title="Server Count"
                value={stats?.serverCount || 0}
                icon={Server}
                gradient="from-primary/20 to-primary/5"
                trend="+2 this week"
                trendUp={true}
              />
            </motion.div>
            
            <motion.div variants={item}>
              <StatusCard
                title="Uptime"
                value={`${Math.floor((stats?.uptime || 0) / 3600)}h`}
                icon={Clock}
                gradient="from-violet-500/20 to-violet-500/5"
              />
            </motion.div>
            
            <motion.div variants={item}>
              <StatusCard
                title="Latency"
                value={`${stats?.ping || 0}ms`}
                icon={Wifi}
                gradient="from-amber-500/20 to-amber-500/5"
                trend={stats?.ping && stats.ping < 100 ? "Excellent" : "High latency"}
                trendUp={stats?.ping ? stats.ping < 100 : true}
              />
            </motion.div>
          </div>

          {/* Logs Section */}
          <motion.div variants={item} className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <Terminal className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-display text-white">System Logs</h3>
              </div>
              <span className="text-xs font-mono text-muted-foreground px-3 py-1 rounded-full bg-white/5 border border-white/5">
                Live Feed • {logs?.length || 0} Events
              </span>
            </div>
            
            <LogTable logs={logs || []} isLoading={logsLoading} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
