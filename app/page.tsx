'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Page() {
  const [result, setResult] = useState<string>('checking...');

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        setResult(`OK ✅ Supabase reachable. session=${data.session ? 'yes' : 'no'}`);
      } catch (e: any) {
        setResult(`NG ❌ ${e?.message ?? String(e)}`);
      }
    })();
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>Supabase Connection Test</h1>
      <pre style={{ marginTop: 12, padding: 12, background: '#111', color: '#0f0' }}>
        {result}
      </pre>
    </main>
  );
} "use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [result, setResult] = useState<string>("checking...");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        setResult(`OK ✅ Supabase reachable. session=${data.session ? "yes" : "no"}`);
      } catch (e: any) {
        setResult(`NG ❌ ${e?.message ?? String(e)}`);
      }
    })();
  }, []);

  const signUp = async () => {
    const { error } = await supabase.auth.signUp({ email, password });
    alert(error ? `NG: ${error.message}` : "OK: signed up. (email確認OFFなら即ログイン可)");
  };

  const signIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    alert(error ? `NG: ${error.message}` : "OK: signed in");
    location.reload();
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    location.reload();
  };

  return (
    <main style={{ padding: 24 }}>
      <h1>Supabase Connection Test</h1>
      <pre style={{ marginTop: 12, padding: 12, background: "#111", color: "#0f0" }}>
        {result}
      </pre>

      <div style={{ marginTop: 16, display: "grid", gap: 8, maxWidth: 360 }}>
        <input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={signUp}>Sign up</button>
          <button onClick={signIn}>Sign in</button>
          <button onClick={signOut}>Sign out</button>
        </div>
      </div>
    </main>
  );
}