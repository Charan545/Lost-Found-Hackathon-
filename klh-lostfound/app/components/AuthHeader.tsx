"use client";
import { useEffect, useState } from "react";

export default function AuthHeader() {
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/auth/session");
      const data = await res.json();
      setSession(data);
    })();
  }, []);

  const signIn = () => {
    window.location.href = "/api/auth/signin?provider=google";
  };
  const signOut = () => {
    window.location.href = "/api/auth/signout";
  };

  if (!session?.user) {
    return (
      <button onClick={signIn} className="px-3 py-1 border rounded">
        Sign in with KLH Google
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {session.user.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={session.user.image} alt="avatar" className="w-8 h-8 rounded-full" />
      )}
      <span className="text-sm">{session.user.name ?? session.user.email}</span>
      <button onClick={signOut} className="px-2 py-1 text-sm border rounded">Sign out</button>
    </div>
  );
}


