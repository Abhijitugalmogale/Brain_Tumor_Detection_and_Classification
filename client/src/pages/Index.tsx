import { useState, useCallback, useEffect } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { MriUpload } from "@/components/MriUpload";
import { PredictionResults } from "@/components/PredictionResults";
import { ChatInterface } from "@/components/ChatInterface";
import { HomeView } from "@/components/HomeView";
import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, Brain, Zap, ShieldCheck } from "lucide-react";
import UltraMedicalBackground from "@/components/PremiumMedicalBackground ";
import ThemeToggle from "@/components/ThemeToggle";

const Index = () => {

  /* ===========================
     THEME SYSTEM
  ============================ */
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("theme") as "dark" | "light") || "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  /* ===========================
     BOOT SEQUENCE
  ============================ */
  const [isBooting, setIsBooting] = useState(true);
  const [bootStatus, setBootStatus] = useState("Initializing Neural Engine...");

  useEffect(() => {
    const sequence = [
      { status: "Connecting to Medical AI Core...", delay: 800 },
      { status: "Loading Brain Tumor Classification Model...", delay: 1600 },
      { status: "Calibrating Neural Pathways...", delay: 2400 },
      { status: "NeuroAI Ready.", delay: 3000 },
    ];

    sequence.forEach((step) => {
      setTimeout(() => setBootStatus(step.status), step.delay);
    });

    const bootTimer = setTimeout(() => setIsBooting(false), 3500);
    return () => clearTimeout(bootTimer);
  }, []);

  /* ===========================
     APP STATE
  ============================ */
  const [activeTab, setActiveTab] = useState("home");
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [prediction, setPrediction] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [stats, setStats] = useState({
    totalScans: 0,
    lastPrediction: "",
    accuracy: 96.5,
  });

  /* ===========================
     HANDLERS
  ============================ */
  const handleImageUpload = useCallback((file: File, previewUrl: string) => {
    setPreview(previewUrl);
    setUploadedFile(file);
    setPrediction(null);
    setError(null);
  }, []);

  const handleClear = useCallback(() => {
    setPreview(null);
    setUploadedFile(null);
    setPrediction(null);
    setError(null);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!uploadedFile) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("image", uploadedFile);

      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Analysis failed");
      }

      const result = {
        tumor: data.prediction,
        confidence: data.confidence,
        gradcamImage: data.gradcam || null,
        originalImage: preview,
      };

      setPrediction(result);

      setStats((prev) => ({
        ...prev,
        totalScans: prev.totalScans + 1,
        lastPrediction: data.prediction,
      }));
    } catch (err: any) {
      setError(err.message || "Error analyzing image");
    } finally {
      setIsAnalyzing(false);
    }
  }, [uploadedFile, preview]);

  /* ===========================
     BOOT SCREEN
  ============================ */
  if (isBooting) {
    return (
      <div className="h-screen w-full bg-[#020617] flex flex-col items-center justify-center overflow-hidden">
        <Brain className="w-20 h-20 text-primary animate-pulse" />
        <h1 className="text-2xl font-black mt-6 text-white tracking-widest">
          NEURO<span className="text-primary italic">AI</span>
        </h1>
        <p className="text-primary/60 text-xs mt-4 font-mono">{bootStatus}</p>
      </div>
    );
  }

  /* ===========================
     MAIN UI
  ============================ */
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex min-h-screen w-full bg-[#F4F7FB] dark:bg-[#0B1120] transition-colors duration-500"
    >
      <AppSidebar activeTab={activeTab} onTabChange={setActiveTab} stats={stats} />

      <main className="flex-1 overflow-y-auto relative">

        {/* Theme Toggle */}
        <div className="absolute top-6 right-6 z-20">
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>

        <UltraMedicalBackground />

        <div className="max-w-4xl mx-auto p-8 relative z-10">
          <AnimatePresence mode="wait">

            {activeTab === "home" && (
              <HomeView onNavigate={setActiveTab} />
            )}

            {activeTab === "analysis" && (
              <div className="space-y-6">

                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  MRI Analysis
                </h2>

                <MriUpload
                  onImageUpload={handleImageUpload}
                  preview={preview}
                  onClear={handleClear}
                />

                {error && (
                  <div className="p-4 bg-red-100 dark:bg-red-500/10 border border-red-300 dark:border-red-500/30 rounded-xl text-red-600 dark:text-red-400 text-sm">
                    {error}
                  </div>
                )}

                {preview && !prediction && (
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="w-full py-4 rounded-xl bg-cyan-500 text-black font-bold disabled:opacity-50"
                  >
                    {isAnalyzing ? "Processing..." : "Initiate MRI Scan"}
                  </button>
                )}

                {prediction && (
                  <PredictionResults prediction={prediction} />
                )}
              </div>
            )}

            {activeTab === "chat" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Neural Assistant
                </h2>
                <ChatInterface />
              </div>
            )}

          </AnimatePresence>
        </div>
      </main>
    </motion.div>
  );
};

export default Index;