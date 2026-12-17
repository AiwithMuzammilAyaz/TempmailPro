"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Mail, ArrowLeft, ShieldAlert } from "lucide-react";

export default function SharedInboxPage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState("");
  useEffect(() => { params.then((value) => setId(value.id)); }, [params]);

  return (
    <main style={{ minHeight: "100vh", background: "#f7f9fd", padding: "70px 20px", color: "#17233d", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: 620, margin: "0 auto", background: "white", border: "1px solid #e8edf5", borderRadius: 16, padding: 30 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 800, fontSize: 20 }}><Mail color="#4667ed" /> TempMailPro</div>
        <h1 style={{ fontSize: 25, marginTop: 32 }}>Shared demo inbox</h1>
        <p style={{ color: "#77839a", lineHeight: 1.7 }}>This is a share-link preview for inbox <strong>{id || "…"}</strong>.</p>
        <div style={{ background: "#fff8e8", color: "#8b681e", padding: 14, borderRadius: 9, display: "flex", gap: 10, fontSize: 13, lineHeight: 1.6 }}>
          <ShieldAlert size={19} /> This first version uses browser-session demo data. Shared links do not yet retrieve messages from a server or persist between devices.
        </div>
        <p style={{ color: "#77839a", fontSize: 13, lineHeight: 1.7 }}>A production shared inbox needs server-side storage and an unguessable access token. Anyone with a working share link may be able to read its messages, so never share sensitive email.</p>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 12, background: "#4667ed", color: "white", borderRadius: 8, padding: "11px 15px", textDecoration: "none", fontSize: 13, fontWeight: 700 }}><ArrowLeft size={16} /> Back to TempMailPro</Link>
      </div>
    </main>
  );
}
