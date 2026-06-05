"use client";

import Header from "@/src/components/Header";
import ResumeCard from "@/src/components/ResumeCard";
import JobDescriptionCard from "@/src/components/JobDescriptionCard";
import { extractResumeText } from "@/src/lib/resumeParser";
import { useAnalysisStore } from "@/src/store/useAnalysisStore";

import { Loader2, Sparkles, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const setResult = useAnalysisStore((state) => state.setResult);

  const [resumeFileName, setResumeFileName] = useState<string | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [tempJd, setTempJd] = useState("");
  const [showJdModal, setShowJdModal] = useState(false);
  const [isParsingResume, setIsParsingResume] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const canAnalyze =
    Boolean(resumeFileName) &&
    Boolean(resumeText.trim()) &&
    Boolean(jdText.trim()) &&
    !isParsingResume &&
    !isAnalyzing;

  const handleResumeUpload = async (file: File) => {
    try {
      setError("");
      setIsParsingResume(true);
      setResumeFileName(file.name);

      const extractedText = await extractResumeText(file);

      if (!extractedText.trim()) {
        throw new Error("No readable text found in resume.");
      }

      setResumeText(extractedText);
    } catch (err) {
      console.error(err);
      setResumeFileName(null);
      setResumeText("");
      setError(
        err instanceof Error
          ? err.message
          : "Unable to read resume. Please upload a valid DOCX or TXT file."
      );
    } finally {
      setIsParsingResume(false);
    }
  };

  const handleAnalyze = async () => {
    if (!canAnalyze) return;

    try {
      setIsAnalyzing(true);
      setError("");

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeFileName,
          resumeText,
          jdText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed.");
      }

      setResult(data);
      router.push("/dashboard/analyze");
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Analysis failed. Please try again."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const saveJD = () => {
    setJdText(tempJd);
    setShowJdModal(false);
    setError("");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e2b6f_0%,#050816_55%,#02030a_100%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-8">
        <Header />

        <section className="mt-20 text-center">
          <h2 className="text-5xl font-bold leading-tight md:text-7xl">
            Ready For Your Next{" "}
            <span className="bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Opportunity?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-400">
            Upload your resume and job description. ApplyMithra will optimize,
            score and prepare your application before you hit apply.
          </p>
        </section>

        <section className="relative mx-auto mt-20 max-w-6xl">
          <div className="absolute inset-0 rounded-full bg-cyan-500/5 blur-3xl" />

          <div className="particle particle-1" />
          <div className="particle particle-2" />
          <div className="particle particle-3" />
          <div className="particle particle-4" />

          <div className="beam-left" />
          <div className="beam-right" />

          <div className="relative z-10 grid items-center gap-10 md:grid-cols-[1fr_220px_1fr]">
            <ResumeCard
              resumeFileName={resumeFileName}
              onUpload={handleResumeUpload}
            />

            <div className="relative mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 via-blue-500 to-cyan-400 shadow-[0_0_120px_rgba(59,130,246,0.75)]">
              <div className="orbit orbit-1" />
              <div className="orbit orbit-2" />
              <div className="orbit orbit-3" />

              <div className="relative z-10 text-center">
                <Sparkles className="mx-auto mb-2 h-9 w-9" />
                <p className="text-4xl font-black">AI</p>
                <p className="text-xs tracking-[0.4em] opacity-80">ENGINE</p>
              </div>
            </div>

            <JobDescriptionCard
              jdText={jdText}
              onAdd={() => {
                setTempJd(jdText);
                setShowJdModal(true);
              }}
            />
          </div>
        </section>

        {isParsingResume && (
          <p className="mt-6 text-center text-cyan-300">
            Reading resume content...
          </p>
        )}

        <div className="mt-16 flex justify-center">
          <button
            onClick={handleAnalyze}
            disabled={!canAnalyze}
            className={`flex items-center gap-3 rounded-2xl px-12 py-5 text-lg font-semibold transition ${
              canAnalyze
                ? "bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 shadow-[0_0_50px_rgba(59,130,246,0.35)] hover:scale-105"
                : "cursor-not-allowed bg-slate-700 text-slate-400 opacity-60"
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="animate-spin" size={22} />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={22} />
                Analyze Resume
              </>
            )}
          </button>
        </div>

        {error && <p className="mt-6 text-center text-red-400">{error}</p>}

        {isAnalyzing && (
          <section className="mx-auto mt-12 max-w-3xl rounded-3xl border border-cyan-500/30 bg-slate-900/60 p-8 text-center shadow-[0_0_60px_rgba(6,182,212,0.15)] backdrop-blur-lg">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 via-blue-500 to-cyan-400">
              <Loader2 className="animate-spin" size={28} />
            </div>

            <h3 className="text-2xl font-bold">Preparing Your AI Analysis</h3>

            <p className="mt-3 text-slate-400">
              ApplyMithra is reading your resume experience, comparing it with
              the job description, checking ATS keywords, missing skills, and
              responsibility alignment.
            </p>
          </section>
        )}

        <section className="mt-24">
          <h3 className="text-3xl font-bold">Recent Analysis</h3>

          <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/30 p-8 text-slate-400">
            No analyses yet.
          </div>
        </section>
      </div>

      {showJdModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6">
          <div className="w-full max-w-3xl rounded-3xl border border-slate-700 bg-slate-900 p-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold">Job Description</h3>

              <button onClick={() => setShowJdModal(false)}>
                <X />
              </button>
            </div>

            <textarea
              value={tempJd}
              onChange={(e) => setTempJd(e.target.value)}
              placeholder="Paste job description here..."
              className="h-80 w-full rounded-2xl border border-slate-700 bg-slate-950 p-4 text-white outline-none"
            />

            <div className="mt-6 flex justify-end">
              <button
                onClick={saveJD}
                className="rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 font-semibold"
              >
                Save JD
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}