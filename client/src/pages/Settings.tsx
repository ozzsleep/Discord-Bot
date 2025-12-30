import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { motion } from "framer-motion";
import { Save, Bell, Shield, Database, Key } from "lucide-react";

export default function Settings() {
  const sections = [
    {
      title: "General Configuration",
      icon: Shield,
      description: "Manage basic bot settings and permissions",
      fields: [
        { label: "Bot Name", type: "text", defaultValue: "Omega Bot" },
        { label: "Prefix", type: "text", defaultValue: "!" },
      ]
    },
    {
      title: "Notifications",
      icon: Bell,
      description: "Configure alert channels and events",
      fields: [
        { label: "Error Reporting Channel", type: "text", defaultValue: "#bot-errors" },
        { label: "Welcome Messages", type: "switch", defaultValue: true },
      ]
    },
    {
      title: "API Access",
      icon: Key,
      description: "Manage API keys and external integrations",
      fields: [
        { label: "API Key", type: "password", defaultValue: "****************" },
      ]
    }
  ];

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 min-h-screen bg-background">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold leading-tight font-display text-white">
            Settings
          </h2>
          <p className="mt-1 text-sm text-muted-foreground font-medium">
            Configure bot parameters and preferences
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25">
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <div className="space-y-6 max-w-4xl">
        {sections.map((section, idx) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="rounded-2xl border border-white/5 bg-card/40 backdrop-blur-md p-6 shadow-lg"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                <section.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{section.title}</h3>
                <p className="text-sm text-muted-foreground">{section.description}</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {section.fields.map((field, i) => (
                <div key={i} className={field.type === 'switch' ? 'col-span-2 flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5' : ''}>
                  <Label className="text-sm font-medium text-white/80 mb-2 block">
                    {field.label}
                  </Label>
                  {field.type === 'switch' ? (
                    <Switch defaultChecked={field.defaultValue as boolean} />
                  ) : (
                    <Input 
                      type={field.type} 
                      defaultValue={field.defaultValue as string}
                      className="bg-black/20 border-white/10 focus:border-primary/50 text-white placeholder:text-white/20"
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
