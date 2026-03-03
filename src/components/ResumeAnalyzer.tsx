import { useState } from "react";
import { Upload, Loader2 } from "lucide-react";

const ResumeAnalyzer = () => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const fd = new FormData();
      fd.append("resume", file);
      const res = await fetch("https://ai-resume-analyzer-backend-0c8r.onrender.com/api/analyze", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Request failed");
      setResult(await res.json());
    } catch {
      setError("Failed to analyze resume. Make sure the API server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Upload Resume</h2>
        <label className="flex cursor-pointer flex-col items-center gap-3 rounded-lg border-2 border-dashed border-border p-8 transition-colors hover:border-primary">
          <Upload className="h-8 w-8 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {file ? file.name : "Click to select a resume file"}
          </span>
          <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </label>
        <button
          onClick={handleAnalyze}
          disabled={!file || loading}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {result && (
  <div className="grid gap-4 sm:grid-cols-2">
    <ResultCard label="Resume Score" value={result.resume_score ?? "N/A"} />
    <ResultCard label="Resume Level" value={result.resume_level ?? "N/A"} />
    <ResultCard label="Best Matched Role" value={result.best_job ?? "N/A"} />
    <ResultCard label="Best Match %" value={result.best_match_percentage ?? "N/A"} />

    <ListCard
      label="Sections Found"
      items={result.sections ?? []}
    />

    <ListCard
      label="Matched Skills"
      items={result.matched_skills ?? []}
    />

    <ListCard
      label="Top 5 Roles"
      items={(result.top_5_roles ?? []).map(
        (role: any) => `${role[0]} - ${role[1]}%`
      )}
      className="sm:col-span-2"
    />
  </div>
)}
    </div>
  );
};

const ResultCard = ({ label, value }: { label: string; value: string | number }) => (
  <div className="rounded-lg border border-border bg-card p-4">
    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
    <p className="mt-1 text-2xl font-bold text-foreground">{String(value)}</p>
  </div>
);

const ListCard = ({ label, items, className = "" }: { label: string; items: string[]; className?: string }) => (
  <div className={`rounded-lg border border-border bg-card p-4 ${className}`}>
    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
    {items.length > 0 ? (
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-foreground">• {typeof item === "string" ? item : JSON.stringify(item)}</li>
        ))}
      </ul>
    ) : (
      <p className="text-sm text-muted-foreground">None</p>
    )}
  </div>
);

export default ResumeAnalyzer;
