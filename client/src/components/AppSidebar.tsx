import {
  Brain,
  Home,
  ScanLine,
  MessageSquare,
  Activity,
  Target,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { motion } from "framer-motion";

interface AppSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  stats: {
    totalScans: number;
    lastPrediction: string;
    accuracy: number;
  };
}

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "analysis", label: "MRI Analysis", icon: ScanLine },
  { id: "chat", label: "AI Chat", icon: MessageSquare },
];

export function AppSidebar({ activeTab, onTabChange, stats }: AppSidebarProps) {
  return (
    <aside className="w-72 min-h-screen 
    bg-white dark:bg-[#111827] 
    border-r border-gray-200 dark:border-white/10 
    flex flex-col p-6 gap-6 transition-colors duration-500">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#0EA5A4] flex items-center justify-center">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-[#0F172A] dark:text-white">
            NeuroAI
          </h1>
          <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Medical Assistant
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`relative flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
              ${
                isActive
                  ? "bg-[#E0F2FE] text-[#0EA5A4] dark:bg-[#1E293B] dark:text-cyan-400"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#1E293B]"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl"
                  transition={{ type: "spring", duration: 0.4 }}
                />
              )}

              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Quick Stats */}
      <div className="bg-white dark:bg-[#1E293B] 
      border border-gray-200 dark:border-white/10 
      shadow-sm rounded-2xl p-4 space-y-4">

        <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Quick Stats
        </h3>

        <StatRow icon={Activity} label="Total Scans" value={String(stats.totalScans)} />
        <StatRow icon={Target} label="Last Prediction" value={stats.lastPrediction || "—"} />
        <StatRow icon={TrendingUp} label="Model Accuracy" value={`${stats.accuracy}%`} />
      </div>

      {/* Disclaimer */}
      <div className="mt-auto bg-white dark:bg-[#1E293B]
      border border-yellow-200 dark:border-yellow-500/20
      rounded-2xl p-4 shadow-sm">

        <div className="flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-yellow-500 mt-1" />
          <div>
            <p className="text-[11px] font-semibold text-yellow-600 dark:text-yellow-400">
              Medical Disclaimer
            </p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed">
              This AI tool is for educational purposes only. Always consult a qualified medical professional.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function StatRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between text-xs">
      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
        <Icon className="w-3.5 h-3.5" />
        <span>{label}</span>
      </div>
      <span className="font-semibold text-[#0F172A] dark:text-white font-mono">
        {value}
      </span>
    </div>
  );
}