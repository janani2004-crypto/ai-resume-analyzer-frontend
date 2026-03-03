import { useState } from "react";
import Navbar from "@/components/Navbar";
import ResumeAnalyzer from "@/components/ResumeAnalyzer";
import JDMatch from "@/components/JDMatch";

const tabs = ["Resume Analyzer", "Resume + JD Match"] as const;

const Index = () => {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>(tabs[0]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6 flex gap-1 rounded-lg border border-border bg-card p-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        {activeTab === "Resume Analyzer" ? <ResumeAnalyzer /> : <JDMatch />}
      </main>
    </div>
  );
};

export default Index;
