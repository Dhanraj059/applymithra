"use client";

import AiFlowGraphic from "@/src/components/AiFlowGraphic";
import { auth, db, googleProvider } from "@/src/lib/firebase";
import { onAuthStateChanged, signInWithPopup } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const headlines = [
  "Before You Apply, Let AI Review Your Resume.",
  "Stop Sending The Same Resume To Every Job.",
  "Match Your Resume With The Job Description.",
  "Discover Missing Skills Before Recruiters Do.",
  "Increase Your ATS Score In Minutes.",
  "Turn Rejections Into Better Applications.",
  "Optimize Your Resume For Every Opportunity.",
  "Generate Tailored Cover Letters Instantly.",
  "Prepare Smarter With AI Interview Insights.",
  "Check Cheskoni Apply CheyMowa.",
];

export default function Home() {
  const router = useRouter();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) router.push("/dashboard");
    });

    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % headlines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e2b6f_0%,#050816_50%,#02030a_100%)]" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12 text-center">
        <div>
          <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
            Apply
            <span className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Mithra
            </span>
          </h1>

          <p className="mt-3 text-lg tracking-wide text-slate-400">
            తనిఖీ & దరఖాస్తు
          </p>
        </div>

        <AiFlowGraphic />

        <div className="mb-10 flex h-28 max-w-5xl items-center justify-center">
          <h2
            key={index}
            className="animate-pulse bg-gradient-to-r from-white via-cyan-300 to-purple-400 bg-clip-text text-4xl font-bold leading-tight text-transparent md:text-6xl"
          >
            {headlines[index]}
          </h2>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="flex items-center gap-4 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-gray-800 shadow-xl transition-all duration-300 hover:scale-105 hover:bg-gray-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            width="24"
            height="24"
          >
            <path
              fill="#FFC107"
              d="M43.611 20.083H42V20H24v8h11.303C33.659 32.657 29.24 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.276 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
            />
            <path
              fill="#FF3D00"
              d="M6.306 14.691l6.571 4.819C14.655 16.108 18.961 13 24 13c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.276 4 24 4c-7.732 0-14.41 4.388-17.694 10.691z"
            />
            <path
              fill="#4CAF50"
              d="M24 44c5.176 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.145 35.091 26.671 36 24 36c-5.219 0-9.626-3.326-11.286-7.946l-6.522 5.025C9.438 39.556 16.227 44 24 44z"
            />
            <path
              fill="#1976D2"
              d="M43.611 20.083H42V20H24v8h11.303c-1.149 3.219-4.076 5.603-7.884 5.603-5.219 0-9.626-3.326-11.286-7.946l-6.522 5.025C9.438 39.556 16.227 44 24 44c11.045 0 20-8.955 20-20 0-1.341-.138-2.65-.389-3.917z"
            />
          </svg>

          Continue with Google
        </button>

        <p className="mt-6 text-sm text-slate-400">
          Secure. Private. Resume-first AI support before you apply.
        </p>
      </div>
    </main>
  );
}