"use client";

import Header from "@/src/components/Header";
import { useAnalysisStore } from "@/src/store/useAnalysisStore";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  Download,
  FileText,
  Mail,
  MessageSquareText,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AnalyzePage() {
  const router = useRouter();
  const result = useAnalysisStore((state) => state.result);
  const [modalType, setModalType] = useState<"cover" | "interview" | null>(
    null
  );

  if (!result) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050816] px-6 text-white">
        <div className="max-w-xl rounded-3xl border border-slate-800 bg-slate-900/50 p-8 text-center">
          <h1 className="text-3xl font-bold">No Analysis Found</h1>
          <p className="mt-4 text-slate-400">
            Please upload a resume and job description first.
          </p>
          <button
            onClick={() => router.push("/dashboard")}
            className="mt-6 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 font-semibold"
          >
            Back To Dashboard
          </button>
        </div>
      </main>
    );
  }

  const skillsAdditions = result.updatedResumePreview?.skillsAdditions ?? [];
  const experienceAdditions =
    result.updatedResumePreview?.experienceAdditions ?? [];

  const updatedResumeText = `
UPDATED RESUME PREVIEW

SKILLS SECTION ADDITIONS:
${skillsAdditions.map((skill) => `- ${skill}`).join("\n")}

EXPERIENCE SECTION ADDITIONS:
${experienceAdditions.map((item) => `- ${item}`).join("\n")}
`;

  const coverLetterText = `
Dear Hiring Team,

I am excited to apply for this position. My background aligns strongly with the role requirements, especially across the matching technical skills identified in the job description.

Based on the role, I can contribute through hands-on experience in:
${result.matchingSkills.map((skill) => `- ${skill}`).join("\n")}

I am confident that my experience can help support scalable application development, technical problem-solving, and delivery of business-focused solutions.

Thank you for your time and consideration.

Sincerely,
Candidate
`;

  const interviewQuestions = [
    "Can you explain your experience with the main skills required in this job description?",
    "Which recent project best matches this role and why?",
    "How have you used the matching skills in real project responsibilities?",
    "Can you explain one challenge you solved in your recent experience?",
    "How would you answer questions about the missing skills identified in this report?",
    "How do you approach debugging production issues?",
    "How do you design scalable backend or full-stack applications?",
    "How do you work with cross-functional teams?",
    "What parts of this JD are strongest for your profile?",
    "What should you avoid overclaiming in the interview?",
  ];

  const downloadTextFile = (fileName: string, content: string) => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e2b6f_0%,#050816_55%,#02030a_100%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-8">
        <Header />

        <button
          onClick={() => router.push("/dashboard")}
          className="mt-10 flex items-center gap-2 text-slate-400 hover:text-white"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="mb-10 mt-10">
          <h1 className="text-5xl font-bold">
            AI Resume{" "}
            <span className="bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Analysis Report
            </span>
          </h1>
          <p className="mt-4 text-slate-400">
            Resume vs Job Description alignment report.
          </p>
        </div>

        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
            <TrendingUp className="mb-4 text-cyan-400" size={32} />
            <p className="text-slate-400">Match Score</p>
            <h2 className="mt-2 text-5xl font-bold">{result.matchScore}%</h2>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
            <FileText className="mb-4 text-purple-400" size={32} />
            <p className="text-slate-400">ATS Score</p>
            <h2 className="mt-2 text-5xl font-bold">{result.atsScore}%</h2>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
            <CheckCircle className="mb-4 text-green-400" size={32} />
            <p className="text-slate-400">Recommendation</p>
            <h2 className="mt-2 text-4xl font-bold">
              {result.recommendation}
            </h2>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
            <h3 className="text-2xl font-bold">Matching Skills</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {result.matchingSkills?.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
            <h3 className="text-2xl font-bold">Skills To Add Into Resume</h3>
            <div className="mt-5 space-y-3">
              {result.safelyAddedSkills?.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-3 text-green-300"
                >
                  <CheckCircle size={18} />
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-yellow-500/30 bg-yellow-500/5 p-8">
          <div className="flex items-center gap-3">
            <ShieldAlert className="text-yellow-300" size={28} />
            <h3 className="text-2xl font-bold">Missing Skills</h3>
          </div>

          <p className="mt-3 text-slate-300">
            These skills are present in the job description but are not strongly
            supported by the resume context. Confirm real experience before
            adding them.
          </p>

          <div className="mt-6 space-y-3">
            {result.missingSkills?.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-3 text-yellow-300"
              >
                <AlertTriangle size={18} />
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
          <div className="flex items-center gap-3">
            <Sparkles className="text-cyan-400" size={28} />
            <h3 className="text-2xl font-bold">
              Experience Alignment Suggestions
            </h3>
          </div>

          <p className="mt-3 text-slate-400">
            ApplyMithra maps safely added skills into the experience section by
            creating role-aligned responsibility bullets.
          </p>

          <ul className="mt-6 space-y-4">
            {result.alignedResponsibilities?.map((item, index) => (
              <li key={index} className="text-slate-300">
                <span className="text-cyan-300">{index + 1}.</span> {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
          <h3 className="text-2xl font-bold">Recruiter Risk Analysis</h3>
          <div className="mt-5 rounded-2xl bg-slate-950 p-6">
            <p className="font-semibold text-purple-300">
              Risk Level: {result.recruiterRiskLevel}
            </p>
            <p className="mt-3 text-slate-300">
              {result.recruiterRiskSummary}
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-cyan-500/20 bg-slate-900/50 p-8">
          <h3 className="text-2xl font-bold">Updated Resume Preview</h3>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-cyan-500/20 bg-slate-950/60 p-6">
              <h4 className="text-lg font-semibold text-cyan-300">
                Skills Section Additions
              </h4>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
                {skillsAdditions.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-purple-500/20 bg-slate-950/60 p-6">
              <h4 className="text-lg font-semibold text-purple-300">
                Experience Section Additions
              </h4>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
                {experienceAdditions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          <button
            onClick={() =>
              downloadTextFile(
                "ApplyMithra_Updated_Resume.txt",
                updatedResumeText
              )
            }
            className="flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-4 font-semibold"
          >
            <Download size={20} />
            Updated Resume
          </button>

          <button
            onClick={() => setModalType("cover")}
            className="flex items-center justify-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 px-6 py-4"
          >
            <Mail size={20} />
            Cover Letter
          </button>

          <button
            onClick={() => setModalType("interview")}
            className="flex items-center justify-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 px-6 py-4"
          >
            <MessageSquareText size={20} />
            InterviewMithra
          </button>
        </section>
      </div>

      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6">
          <div className="max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-700 bg-slate-900 p-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold">
                {modalType === "cover" ? "Cover Letter" : "InterviewMithra"}
              </h3>

              <button onClick={() => setModalType(null)}>
                <X />
              </button>
            </div>

            {modalType === "cover" ? (
              <>
                <pre className="whitespace-pre-wrap rounded-2xl bg-slate-950 p-6 text-slate-300">
                  {coverLetterText}
                </pre>

                <button
                  onClick={() =>
                    downloadTextFile(
                      "ApplyMithra_Cover_Letter.txt",
                      coverLetterText
                    )
                  }
                  className="mt-6 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 font-semibold"
                >
                  Download Cover Letter
                </button>
              </>
            ) : (
              <>
                <div className="space-y-4">
                  {interviewQuestions.map((question, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-slate-800 bg-slate-950 p-5"
                    >
                      <p className="text-cyan-300">Question {index + 1}</p>
                      <p className="mt-2 text-slate-300">{question}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() =>
                    downloadTextFile(
                      "ApplyMithra_Interview_Questions.txt",
                      interviewQuestions
                        .map((q, i) => `${i + 1}. ${q}`)
                        .join("\n\n")
                    )
                  }
                  className="mt-6 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 font-semibold"
                >
                  Download Interview Questions
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}