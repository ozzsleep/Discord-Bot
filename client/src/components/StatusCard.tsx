import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatusCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  className?: string;
  gradient?: string;
}

export function StatusCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendUp, 
  className,
  gradient = "from-primary/20 to-primary/5" 
}: StatusCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/5 bg-card/40 p-6 backdrop-blur-md shadow-lg",
        className
      )}
    >
      {/* Background Gradient Mesh */}
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-50", gradient)} />
      
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground tracking-wide font-display uppercase">{title}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-3xl font-bold text-white font-mono tracking-tight">{value}</h3>
            {trend && (
              <span className={cn(
                "text-xs font-medium px-1.5 py-0.5 rounded-full bg-white/5",
                trendUp ? "text-emerald-400" : "text-rose-400"
              )}>
                {trend}
              </span>
            )}
          </div>
        </div>
        <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10 backdrop-blur-sm">
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
      
      {/* Decorative shine effect */}
      <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-white/5 blur-3xl pointer-events-none" />
    </motion.div>
  );
}
