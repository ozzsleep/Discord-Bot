import { BotLog } from "@shared/schema";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Terminal, Info, AlertTriangle, CheckCircle2 } from "lucide-react";

interface LogTableProps {
  logs: BotLog[];
  isLoading: boolean;
}

const typeIcons = {
  info: <Info className="w-4 h-4 text-sky-400" />,
  error: <AlertTriangle className="w-4 h-4 text-rose-400" />,
  command: <Terminal className="w-4 h-4 text-emerald-400" />,
  success: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
};

const typeStyles = {
  info: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  error: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  command: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export function LogTable({ logs, isLoading }: LogTableProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-16 w-full rounded-xl bg-white/5 animate-pulse" />
        ))}
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted-foreground border border-dashed border-white/10 rounded-2xl bg-white/5">
        <Terminal className="w-12 h-12 mb-4 opacity-50" />
        <p className="text-lg font-medium">No logs recorded yet</p>
        <p className="text-sm opacity-60">Bot activity will appear here</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/5 bg-card/30 backdrop-blur-sm shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider font-display">Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider font-display">Message</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider font-display">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {logs.map((log, index) => (
              <motion.tr
                key={log.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group hover:bg-white/5 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap w-[140px]">
                  <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium border ${typeStyles[log.type as keyof typeof typeStyles] || "bg-white/10 text-white border-white/10"}`}>
                    {typeIcons[log.type as keyof typeof typeIcons] || <Info className="w-4 h-4" />}
                    <span className="uppercase tracking-wide">{log.type}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-foreground/90 font-mono group-hover:text-white transition-colors">
                    {log.message}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <span className="text-xs text-muted-foreground font-mono">
                    {log.createdAt ? format(new Date(log.createdAt), 'MMM d, HH:mm:ss') : '-'}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
