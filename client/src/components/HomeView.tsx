import { motion } from "framer-motion";
import {
  Brain,
  ScanLine,
  MessageSquare,
  Shield,
  Zap,
  Activity,
  ChevronRight,
} from "lucide-react";

interface HomeViewProps {
  onNavigate: (tab: string) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const features = [
    {
      icon: ScanLine,
      title: "MRI Analysis",
      desc: "Instant tumor classification with visual heatmap explanation.",
      action: "analysis",
    },
    {
      icon: MessageSquare,
      title: "AI Chat Assistant",
      desc: "Ask neurological questions powered by medical AI.",
      action: "chat",
    },
    {
      icon: Shield,
      title: "Diagnostic Integrity",
      desc: "Validated against thousands of annotated imaging datasets.",
      action: null,
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-4xl mx-auto space-y-12 py-6"
    >
      {/* HERO */}
      <motion.div variants={itemVariants} className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full 
        bg-[#E0F7FA] dark:bg-[#0EA5A4]/20 border border-[#0EA5A4]/20">

          <Zap className="w-3 h-3 text-[#0EA5A4]" />
          <span className="text-[10px] font-semibold text-[#0EA5A4] uppercase tracking-widest">
            Medical AI System v2.0
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight 
        text-[#0F172A] dark:text-white">
          Neuro<span className="text-[#0EA5A4]">AI</span>
        </h1>

        <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
          Advanced neural imaging platform for rapid and reliable brain pathology detection.
        </p>
      </motion.div>

      {/* STATS */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-3 gap-5"
      >
        {[
          { icon: Activity, label: "Accuracy", value: "96.5%" },
          { icon: Brain, label: "Model Version", value: "v4-Core" },
          { icon: ScanLine, label: "Latency", value: "<1.2s" },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white dark:bg-[#1E293B]
            border border-gray-200 dark:border-white/10
            shadow-sm rounded-2xl p-6 transition"
          >
            <stat.icon className="w-5 h-5 text-[#0EA5A4] mb-3" />
            <p className="text-2xl font-bold text-[#0F172A] dark:text-white">
              {stat.value}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>

      {/* FEATURES */}
      <div className="grid gap-4">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={feature.action ? { scale: 1.02 } : {}}
            onClick={() => feature.action && onNavigate(feature.action)}
            className={`bg-white dark:bg-[#1E293B]
            border border-gray-200 dark:border-white/10
            rounded-2xl p-6 flex items-center gap-5
            transition shadow-sm ${
              feature.action ? "cursor-pointer hover:shadow-md" : "opacity-80"
            }`}
          >
            <div className="w-12 h-12 rounded-xl 
            bg-[#E0F2FE] dark:bg-[#0EA5A4]/20 
            flex items-center justify-center">
              <feature.icon className="w-5 h-5 text-[#0EA5A4]" />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white">
                {feature.title}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {feature.desc}
              </p>
            </div>

            {feature.action && (
              <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-300" />
            )}
          </motion.div>
        ))}
      </div>

      {/* FOOTER */}
      <motion.div variants={itemVariants} className="text-center pt-4">
        <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest">
          Secure Medical Interface • Zero Data Retention
        </p>
      </motion.div>
    </motion.div>
  );
}