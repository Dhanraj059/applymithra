import { Briefcase, CheckCircle } from "lucide-react";

type JobDescriptionCardProps = {
  jdText: string;
  onAdd: () => void;
};

export default function JobDescriptionCard({
  jdText,
  onAdd,
}: JobDescriptionCardProps) {
  const jdAdded = jdText.trim().length > 0;

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8 backdrop-blur-lg transition hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]">
      <Briefcase className="mb-5 h-12 w-12 text-purple-400" />

      <h3 className="text-3xl font-bold">
        Job Description
      </h3>

      {jdAdded ? (
        <div className="mt-4 text-purple-300">
          <div className="flex items-center gap-2">
            <CheckCircle size={20} />
            <span>Job Description Added</span>
          </div>

          <p className="mt-3 line-clamp-3 text-sm text-slate-300">
            {jdText}
          </p>
        </div>
      ) : (
        <p className="mt-3 text-slate-400">
          Paste or upload the job description you want to match.
        </p>
      )}

      <button
        onClick={onAdd}
        className="mt-8 rounded-xl bg-purple-500 px-6 py-3 font-medium transition hover:bg-purple-400"
      >
        {jdAdded ? "Edit JD" : "Add JD"}
      </button>
    </div>
  );
}