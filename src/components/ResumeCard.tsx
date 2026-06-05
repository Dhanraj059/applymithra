import { CheckCircle, FileText } from "lucide-react";

type ResumeCardProps = {
  resumeFileName: string | null;
  onUpload: (file: File) => void;
};

export default function ResumeCard({
  resumeFileName,
  onUpload,
}: ResumeCardProps) {
  const resumeUploaded = Boolean(resumeFileName);

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8 backdrop-blur-lg transition hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]">
      <FileText className="mb-5 h-12 w-12 text-cyan-400" />

      <h3 className="text-3xl font-bold">Resume</h3>

      {resumeUploaded ? (
        <div className="mt-4 text-cyan-300">
          <div className="flex items-center gap-2">
            <CheckCircle size={20} />
            <span>Resume uploaded successfully</span>
          </div>

          <p className="mt-3 truncate text-sm text-slate-300">
            {resumeFileName}
          </p>
        </div>
      ) : (
        <p className="mt-3 text-slate-400">
          No resume uploaded yet. Upload your PDF or DOCX resume.
        </p>
      )}

      <label className="mt-8 inline-block cursor-pointer rounded-xl bg-cyan-500 px-6 py-3 font-medium text-black transition hover:bg-cyan-400">
        {resumeUploaded ? "Change Resume" : "Upload Resume"}

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) onUpload(file);
          }}
        />
      </label>
    </div>
  );
}