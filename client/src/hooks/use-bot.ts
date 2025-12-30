import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type BotLog, type InsertBotLog } from "@shared/routes";

// GET /api/stats
export function useBotStats() {
  return useQuery({
    queryKey: [api.stats.get.path],
    queryFn: async () => {
      const res = await fetch(api.stats.get.path);
      if (!res.ok) throw new Error("Failed to fetch bot stats");
      return api.stats.get.responses[200].parse(await res.json());
    },
    refetchInterval: 5000, // Poll every 5s as requested
  });
}

// GET /api/logs
export function useBotLogs() {
  return useQuery({
    queryKey: [api.logs.list.path],
    queryFn: async () => {
      const res = await fetch(api.logs.list.path);
      if (!res.ok) throw new Error("Failed to fetch logs");
      return api.logs.list.responses[200].parse(await res.json());
    },
    refetchInterval: 5000, // Also poll logs to keep them fresh
  });
}

// POST /api/logs (Simulate creating a log - mostly for testing/manual entry if needed)
export function useCreateLog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertBotLog) => {
      const res = await fetch(api.logs.create.path, {
        method: api.logs.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) throw new Error('Failed to create log');
      return api.logs.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.logs.list.path] }),
  });
}
