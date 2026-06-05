import { Briefcase, FileText, Sparkles } from "lucide-react";

export default function AiFlowGraphic() {
  return (
    <div className="relative mx-auto my-10 flex h-[320px] w-full max-w-6xl items-center justify-center overflow-hidden">
      <div className="absolute inset-0 rounded-full bg-cyan-500/5 blur-3xl" />

      {/* Animated particles */}
      <div className="particle particle-1" />
      <div className="particle particle-2" />
      <div className="particle particle-3" />
      <div className="particle particle-4" />
      <div className="particle particle-5" />
      <div className="particle particle-6" />

      {/* Flow lines */}
      <div className="beam-left" />
      <div className="beam-right" />

      <div className="relative z-10 grid w-full items-center gap-8 md:grid-cols-3">
        <div className="floating-card rounded-3xl border border-cyan-500/30 bg-slate-900/60 p-6 text-center shadow-[0_0_50px_rgba(6,182,212,0.25)] backdrop-blur-xl">
          <FileText className="mx-auto mb-4 h-12 w-12 text-cyan-400" />
          <h3 className="text-xl font-bold">Resume</h3>
          <p className="mt-2 text-sm text-slate-400">
            Skills • Experience • Projects
          </p>
        </div>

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

        <div className="floating-card floating-delay rounded-3xl border border-purple-500/30 bg-slate-900/60 p-6 text-center shadow-[0_0_50px_rgba(168,85,247,0.25)] backdrop-blur-xl">
          <Briefcase className="mx-auto mb-4 h-12 w-12 text-purple-400" />
          <h3 className="text-xl font-bold">Job Description</h3>
          <p className="mt-2 text-sm text-slate-400">
            Role • Skills • Responsibilities
          </p>
        </div>
      </div>
    </div>
  );
}