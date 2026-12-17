"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Copy, Plus, Trash2, Mail, Inbox, ShieldCheck, RefreshCw,
  Share2, Search, Check, Clock3, ArrowUpRight, Zap, Menu,
} from "lucide-react";

type Message = {
  id: string;
  sender: string;
  email: string;
  subject: string;
  preview: string;
  time: string;
  body: string;
  unread: boolean;
};

type Mailbox = {
  id: string;
  address: string;
  created: string;
  messages: Message[];
};

const sampleMessages: Message[] = [
  {
    id: "m1",
    sender: "Welcome Team",
    email: "hello@example.test",
    subject: "Welcome to your demo inbox",
    preview: "Your temporary inbox is ready to explore.",
    time: "Just now",
    body: "Welcome to TempMailPro. This is a sample message so you can explore the inbox interface. Real incoming email is not connected yet.",
    unread: true,
  },
  {
    id: "m2",
    sender: "TempMailPro",
    email: "updates@example.test",
    subject: "A quick guide to your inbox",
    preview: "You can create more inboxes and share a read-only link.",
    time: "2 min ago",
    body: "Create multiple demo inboxes, select one to read its sample messages, and use Share to copy a link. Anyone who has a share link can view that inbox.",
    unread: false,
  },
];

function makeAddress() {
  const first = ["oliver", "james", "william", "henry", "jack", "noah", "emma", "ava", "sophia", "mia"];
  const last = ["miller", "wilson", "johnson", "brown", "davis", "taylor", "anderson", "thomas"];
  const pick = (items: string[]) => items[Math.floor(Math.random() * items.length)];
  return `${pick(first)}.${pick(last)}${Math.floor(10 + Math.random() * 89)}@tempmailpro.demo`;
}

function newMailbox(): Mailbox {
  return {
    id: crypto.randomUUID(),
    address: makeAddress(),
    created: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    messages: sampleMessages.map((message) => ({ ...message, id: crypto.randomUUID() })),
  };
}

export default function Home() {
  const [mailboxes, setMailboxes] = useState<Mailbox[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tempmailpro-inboxes");
      const savedActive = localStorage.getItem("tempmailpro-active");
      const parsed = saved ? JSON.parse(saved) as Mailbox[] : [];
      const initial = parsed.length ? parsed : [newMailbox(), newMailbox()];
      setMailboxes(initial);
      setActiveId(savedActive && initial.some((box) => box.id === savedActive) ? savedActive : initial[0]?.id ?? "");
    } catch {
      setMailboxes([newMailbox(), newMailbox()]);
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("tempmailpro-inboxes", JSON.stringify(mailboxes));
    localStorage.setItem("tempmailpro-active", activeId);
  }, [mailboxes, activeId, ready]);
  const [activeId, setActiveId] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<string | null>("m1");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [messageFilter, setMessageFilter] = useState<"all" | "unread">("all");

  const active = mailboxes.find((box) => box.id === activeId) ?? mailboxes[0];
  const filtered = useMemo(() => {
    if (!active) return [];
    const term = query.toLowerCase();
    return active.messages.filter((message) =>
      [message.sender, message.email, message.subject, message.preview, message.body].some((value) => value.toLowerCase().includes(term)) &&
      (messageFilter === "all" || message.unread)
    );
  }, [active, query, messageFilter]);
  const message = active?.messages.find((item) => item.id === selectedMessage) ?? filtered[0];

  function announce(text: string) {
    setNotice(text);
    window.setTimeout(() => setNotice(""), 2400);
  }

  async function copyText(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      announce(`${label} copied`);
    } catch {
      announce("Clipboard unavailable in this browser");
    }
  }

  function createInbox() {
    const mailbox = newMailbox();
    setMailboxes((current) => [mailbox, ...current]);
    setActiveId(mailbox.id);
    setSelectedMessage(mailbox.messages[0]?.id ?? null);
    setQuery("");
    announce("New demo inbox created");
  }

  function deleteInbox(id: string) {
    const remaining = mailboxes.filter((box) => box.id !== id);
    setMailboxes(remaining);
    if (activeId === id) {
      setActiveId(remaining[0]?.id ?? "");
      setSelectedMessage(remaining[0]?.messages[0]?.id ?? null);
    }
    announce("Inbox deleted from this demo session");
  }

  function shareInbox() {
    if (!active) return;
    const url = `${window.location.origin}/shared/${active.id}`;
    copyText(url, "Demo share link");
  }

  function openMessage(id: string) {
    setSelectedMessage(id);
    if (!active) return;
    setMailboxes((current) => current.map((box) => box.id === active.id
      ? { ...box, messages: box.messages.map((item) => item.id === id ? { ...item, unread: false } : item) }
      : box));
  }

  function deleteMessage(id: string) {
    if (!active) return;
    const nextMessages = active.messages.filter((item) => item.id !== id);
    setMailboxes((current) => current.map((box) => box.id === active.id ? { ...box, messages: nextMessages } : box));
    setSelectedMessage(nextMessages[0]?.id ?? null);
    announce("Message removed from this demo inbox");
  }

  function selectInbox(id: string) {
    setActiveId(id);
    const target = mailboxes.find((box) => box.id === id);
    setSelectedMessage(target?.messages[0]?.id ?? null);
    setQuery("");
    setMobileOpen(false);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="TempMailPro home">
          <span className="brand-mark"><Mail size={21} /></span>
          <span>TempMail<span className="brand-accent">Pro</span></span>
        </Link>
        <nav className="top-links">
          <a href="#inbox">Inbox</a>
          <a href="#how-it-works">How it works</a>
          <span className="demo-pill"><span /> Demo mode</span>
        </nav>
        <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu"><Menu /></button>
      </header>

      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow"><Zap size={14} /> YOUR TEMPORARY EMAIL SPACE</div>
          <h1>Inbox freedom.<br /><span>No clutter.</span></h1>
          <p>Create a disposable demo inbox in seconds. Keep your everyday email separate.</p>
          <button className="primary-button" onClick={createInbox}><Plus size={18} /> Create new inbox</button>
          <div className="hero-trust"><ShieldCheck size={15} /> No sign-up needed for this demo</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="mail-illustration"><Mail size={76} strokeWidth={1.15} /></div>
          <span className="float-dot dot-one" /><span className="float-dot dot-two" /><span className="float-dot dot-three" />
        </div>
      </section>

      <section className="workspace" id="inbox">
        <div className="section-heading">
          <div><span className="section-kicker">YOUR WORKSPACE</span><h2>Temporary inboxes</h2></div>
          <button className="outline-button" onClick={createInbox}><Plus size={16} /> New inbox</button>
        </div>

        <div className={`inbox-layout ${mobileOpen ? "mobile-show-list" : ""}`}>
          <aside className="inbox-sidebar">
            <div className="sidebar-title"><span>MY INBOXES</span><span className="count">{mailboxes.length}</span></div>
            {mailboxes.length === 0 ? (
              <div className="empty-sidebar"><Inbox size={25} /><p>No inboxes yet</p><button onClick={createInbox}>Create one</button></div>
            ) : mailboxes.map((box) => (
              <button key={box.id} className={`mailbox-item ${(active?.id === box.id) ? "active" : ""}`} onClick={() => selectInbox(box.id)}>
                <span className="mailbox-icon"><Mail size={17} /></span>
                <span className="mailbox-info"><strong>{box.address.split("@")[0]}</strong><small>{box.messages.filter((item) => item.unread).length} unread · {box.messages.length} total</small></span>
                <span className="mailbox-arrow"><ArrowUpRight size={15} /></span>
              </button>
            ))}
            <div className="sidebar-note"><ShieldCheck size={16} /><span>Saved in this browser on this device. Clear browser data to remove local copies.</span></div>
          </aside>

          <section className="inbox-main">
            {!active ? (
              <div className="empty-state"><Inbox size={36} /><h3>No inbox selected</h3><p>Create an inbox to get started.</p><button className="primary-button" onClick={createInbox}><Plus size={17} /> Create inbox</button></div>
            ) : (
              <>
                <div className="address-panel">
                  <div className="address-top"><div><span className="section-kicker">YOUR TEMPORARY ADDRESS</span><div className="address-value">{active.address}</div></div><span className="active-status"><span /> Active</span></div>
                  <div className="address-actions">
                    <button className="small-action primary-small" onClick={() => copyText(active.address, "Email address")}><Copy size={15} /> Copy address</button>
                    <button className="small-action" onClick={shareInbox}><Share2 size={15} /> Share inbox</button>
                    <button className="icon-action danger" title="Delete inbox" onClick={() => deleteInbox(active.id)}><Trash2 size={16} /></button>
                  </div>
                </div>

                <div className="message-panel">
                  <div className="message-toolbar"><div><h3>Messages</h3><span>{active.messages.length} sample emails · {active.messages.filter((item) => item.unread).length} unread</span></div><button className="icon-action" title="Refresh demo messages" onClick={() => announce("Demo inbox is up to date")}><RefreshCw size={16} /></button></div>
                  <div className="filter-row"><button className={messageFilter === "all" ? "filter-chip active" : "filter-chip"} onClick={() => setMessageFilter("all")}>All messages</button><button className={messageFilter === "unread" ? "filter-chip active" : "filter-chip"} onClick={() => setMessageFilter("unread")}>Unread only</button></div>
                  <div className="message-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search messages..." /></div>
                  <div className="message-content">
                    <div className="message-list">
                      {filtered.length === 0 ? <div className="no-messages">No matching messages</div> : filtered.map((item) => (
                        <button key={item.id} className={`message-item ${(message?.id === item.id) ? "selected" : ""}`} onClick={() => openMessage(item.id)}>
                          <span className="sender-row"><strong>{item.sender}</strong><small>{item.time}</small></span>
                          <span className="subject-row">{item.subject}</span><span className="preview-row">{item.preview}</span>
                          {item.unread && <span className="unread-dot" />}
                        </button>
                      ))}
                    </div>
                    <article className="message-reader">
                      {message ? <><div className="reader-meta"><span className="reader-avatar">{message.sender.charAt(0)}</span><div><strong>{message.sender}</strong><small>{message.email}</small></div><span className="reader-time"><Clock3 size={13} /> {message.time}</span></div><h4>{message.subject}</h4><p>{message.body}</p><div className="reader-actions"><button className="small-action" onClick={() => copyText(message.email, "Sender address")}><Copy size={14} /> Copy sender</button><button className="small-action danger-message" onClick={() => deleteMessage(message.id)}><Trash2 size={14} /> Delete message</button></div><div className="demo-message-label"><ShieldCheck size={14} /> Sample message — not a real email</div></> : <div className="reader-empty"><Mail size={27} /><p>Select a message to read it</p></div>}
                    </article>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </section>

      <section className="how-section" id="how-it-works"><span className="section-kicker">SIMPLE BY DESIGN</span><h2>How it works</h2><div className="steps-grid"><div className="step-card"><span>01</span><h3>Create an inbox</h3><p>Generate a demo email address with one click.</p></div><div className="step-card"><span>02</span><h3>Explore messages</h3><p>View sample messages in the inbox interface.</p></div><div className="step-card"><span>03</span><h3>Share when needed</h3><p>Copy a demo share URL to show this inbox view.</p></div></div></section>

      <footer className="footer"><a className="brand" href="#"><span className="brand-mark"><Mail size={19} /></span><span>TempMail<span className="brand-accent">Pro</span></span></a><span>Demo experience · Real email delivery is not connected</span><span>© 2026 TempMailPro</span></footer>
      {notice && <div className="toast"><Check size={16} /> {notice}</div>}
    </main>
  );
}
