"use client";

import { auth } from "@/src/lib/firebase";
import { signOut } from "firebase/auth";
import { ChevronDown, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function Header() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setOpen(false);
    router.push("/");
  };

  return (
    <header className="flex items-center justify-between">
      <div
        onClick={() => router.push("/dashboard")}
        className="flex cursor-pointer items-center gap-3"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 text-lg font-black text-white">
          A
        </div>

        <h1 className="text-4xl font-bold">
          Apply
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Mithra
          </span>
        </h1>
      </div>

      {user && (
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900/60 px-3 py-2 transition hover:border-cyan-400"
          >
            <img
              src={user.photoURL || ""}
              alt="Profile"
              className="h-10 w-10 rounded-full"
            />

            <ChevronDown size={18} />
          </button>

          {open && (
            <div className="absolute right-0 z-50 mt-4 w-80 rounded-3xl border border-slate-700 bg-slate-900/95 p-5 shadow-[0_0_40px_rgba(6,182,212,0.18)] backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <img
                  src={user.photoURL || ""}
                  alt="Profile"
                  className="h-14 w-14 rounded-full"
                />

                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">
                    {user.displayName || "ApplyMithra User"}
                  </p>

                  <p className="truncate text-sm text-slate-400">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-700 pt-4">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl p-3 text-left text-red-300 transition hover:bg-slate-800"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}