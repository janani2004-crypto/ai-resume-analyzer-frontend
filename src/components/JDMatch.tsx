import { useState } from "react";
import { Upload, Loader2 } from "lucide-react";

const JDMatch = () => {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleCompare = async () => {
    if (!file || !jd.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const fd = new FormData();
      fd.append("resume", file);
      fd.append("job_description", jd);
      const res = await fetch("https://ai-resume-analyzer-backend-0c8r.onrender.com/api/jd-match",  { method: "POST", body: fd });
      if (!res.ok) throw new Error("Request failed");
      setResult(await res.json());
    } catch {
      setError("Failed to compare. Make sure the API server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Upload Resume & Job Description</h2>
        <label className="flex cursor-pointer flex-col items-center gap-3 rounded-lg border-2 border-dashed border-border p-6 transition-colors hover:border-primary">
          <Upload className="h-8 w-8 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {file ? file.name : "Click to select a resume file"}
          </span>
          <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </label>
        <textarea
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          placeholder="Paste the job description here..."
          rows={6}
          className="mt-4 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={handleCompare}
          disabled={!file || !jd.trim() || loading}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? "Comparing..." : "Compare"}
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {result && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">JD Match %</p>
            <p className="mt-1 text-2xl font-bold text-foreground">
              {result.jd_match_percentage ?? result["JD Match Percentage"] ?? "N/A"}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Matched Skills</p>
            <SkillList items={result.matched_skills ?? result["Matched Skills"] ?? []} />
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:col-span-2">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Missing Skills</p>
            <SkillList items={result.missing_skills ?? result["Missing Skills"] ?? []} />
          </div>
        </div>
      )}
    </div>
  );
};

const SkillList = ({ items }: { items: string[] }) =>
  items.length > 0 ? (
    <div className="flex flex-wrap gap-2">
      {items.map((s, i) => (
        <span key={i} className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs text-foreground">{s}</span>
      ))}
    </div>
  ) : (
    <p className="text-sm text-muted-foreground">None</p>
  );

export default JDMatch;
