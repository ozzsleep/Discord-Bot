import { useBotLogs } from "@/hooks/use-bot";
import { LogTable } from "@/components/LogTable";
import { Terminal, Download, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LogsPage() {
  const { data: logs, isLoading } = useBotLogs();

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 min-h-screen bg-background">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold leading-tight font-display text-white">
            System Logs
          </h2>
          <p className="mt-1 text-sm text-muted-foreground font-medium">
            Complete history of bot events and errors
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="bg-card/30 backdrop-blur-xl border border-white/5 rounded-2xl shadow-xl overflow-hidden p-1">
        <div className="bg-black/40 border-b border-white/5 p-4 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/50" />
            <div className="w-3 h-3 rounded-full bg-amber-500/50" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
          </div>
          <div className="ml-4 text-xs font-mono text-muted-foreground flex items-center gap-2">
            <Terminal className="w-3 h-3" />
            root@bot-server:~/logs
          </div>
        </div>
        <LogTable logs={logs || []} isLoading={isLoading} />
      </div>
    </div>
  );
}
