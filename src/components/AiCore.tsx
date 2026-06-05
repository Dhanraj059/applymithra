export default function AiCore() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">

      <div className="hidden md:block h-[2px] w-20 bg-gradient-to-r from-cyan-500 to-transparent" />

      <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 via-blue-500 to-cyan-400 shadow-[0_0_80px_rgba(59,130,246,0.5)]">

        <div className="text-center">
          <div className="text-3xl font-bold">
            AI
          </div>

          <div className="text-xs tracking-widest opacity-80">
            CORE
          </div>
        </div>

      </div>

      <div className="hidden md:block h-[2px] w-20 bg-gradient-to-l from-purple-500 to-transparent" />

    </div>
  );
}