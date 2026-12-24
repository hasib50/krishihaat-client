"use client";
import FarmerTip from "./FarmerTip";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/apiFetch";
import { art } from "@/lib/art";

const ideas = ["I need 10 kg of good mango in Dhaka this month", "Which rice batch is the cheapest?", "Suggest something from Rajshahi under ৳3,000", "How do I store hilsa at home?"];

// Links become bold titles, because each batch also gets a card below the answer
const plain = (text) => text.replace(/\[([^\]]+)\]\(\/batches\/[a-f0-9]{24}\)/g, "$1").replaceAll("**", "");

function Card({ batch: b }) {
  return (
    <Link href={`/batches/${b._id}`} className="flex items-center gap-3 rounded-2xl border border-base-300 bg-white p-2 pr-4 transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lg">
      <img src={b.image || art(b.category, b.cropName)} alt="" className="h-14 w-16 shrink-0 rounded-xl object-cover" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold">{b.title}</span>
        <span className="block truncate text-xs opacity-60">{b.farmName}, {b.district} · {b.availableKg} kg left</span>
      </span>
      <b className="font-display text-lg text-primary">৳{b.pricePerKg}<span className="text-xs font-normal opacity-60">/kg</span></b>
    </Link>
  );
}

export default function AssistantChat() {
  const { data, isPending } = authClient.useSession();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const end = useRef(null);
  useEffect(() => {
    end.current?.parentElement.scrollTo({ top: end.current.parentElement.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  async function send(text) {
    if (!text.trim() || busy) return;
    const next = [...messages, { role: "user", text }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const { reply, batches } = await apiFetch("/api/ai/chat", { method: "POST", body: JSON.stringify({ messages: next }) });
      setMessages([...next, { role: "model", text: reply, batches }]);
    } catch (err) {
      // Put the question back in the box so one click on Send tries again
      setMessages(messages);
      setInput(text);
      setError("The AI could not answer just now. Your question is still in the box, press send to try again.");
      toast.error(err.message || "The AI could not answer just now. Please try again.");
    }
    setBusy(false);
  }

  if (isPending) return <div className="wrap max-w-2xl py-16"><div className="skeleton h-96 rounded-box" /></div>;
  if (!data || data.user.role !== "user") {
    return (
      <div className="wrap max-w-xl py-24 text-center">
        <p className="text-6xl">🌾</p>
        <h1 className="heading my-4">Harvest Assistant</h1>
        <p className="mb-6">{data ? "The assistant helps buyers. Please use a buyer account." : "Login as a buyer to ask the assistant about open batches."}</p>
        {!data && <Link href="/login?next=/assistant" className="btn btn-primary">Login</Link>}
      </div>
    );
  }
  return (
    <div className="wrap py-12">
      <p className="mb-1 font-semibold text-primary">আপনার ফসল সহকারী</p>
      <h1 className="heading">AI Harvest Assistant</h1>
      <p className="mb-6 max-w-xl opacity-70">Ask in your own words. It reads the open batches and suggests what fits your need and budget.</p>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_18rem]">
        <div className="min-w-0 overflow-hidden rounded-box border border-base-300 bg-white shadow-xl">
          <div className="flex items-center gap-3 bg-accent px-5 py-3 text-white">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-secondary font-bold text-accent">AI</span>
            <span className="flex-1"><b className="block">Harvest Assistant</b><span className="text-xs opacity-70">Answers from live KrishiHaat batches</span></span>
            <button type="button" onClick={() => { setMessages([]); setError(""); }} disabled={busy} className="btn btn-ghost btn-sm">New chat</button>
          </div>
          <div className="flex h-[30rem] flex-col gap-3 overflow-y-auto p-5">
            {messages.length === 0 && <p className="m-auto max-w-xs text-center opacity-60">🌾 Tell me the crop, kg, district or budget you have in mind.</p>}
            {messages.map((m, i) => m.role === "user" ? (
              <p key={i} className="max-w-[85%] self-end rounded-3xl rounded-br-md bg-primary px-4 py-2 text-white">{m.text}</p>
            ) : (
              <div key={i} className="flex w-full max-w-[92%] flex-col gap-2 self-start">
                <p className="whitespace-pre-wrap rounded-3xl rounded-bl-md bg-base-200 px-4 py-3 leading-relaxed">{plain(m.text)}</p>
                {m.batches?.map((b) => <Card key={b._id} batch={b} />)}
              </div>
            ))}
            {busy && <div className="self-start rounded-3xl bg-base-200 px-4 py-3"><span className="loading loading-dots loading-sm" aria-label="The assistant is thinking" /></div>}
            <div ref={end} />
          </div>
          {error && <p role="alert" className="mx-4 rounded-box bg-error/10 p-3 text-error">{error}</p>}
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-base-300 p-4">
            <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Ask about crops, kg, budget or district…" aria-label="Your question" className="input input-bordered min-w-0 flex-1 rounded-full bg-white" />
            <button disabled={busy || !input.trim()} className="btn btn-primary" aria-label="Send"><Send size={18} /></button>
          </form>
        </div>
        <div className="flex flex-col gap-6">
        <aside className="rounded-box border border-base-300 bg-white p-5">
          <h2 className="mb-3 font-display text-xl font-bold">Try asking</h2>
          <div className="flex flex-col gap-2">
            {ideas.map((q) => <button key={q} type="button" disabled={busy} onClick={() => send(q)} className="rounded-2xl bg-base-200 px-4 py-2 text-left text-sm transition hover:bg-secondary/30">{q}</button>)}
          </div>
        </aside>
        <FarmerTip />
        </div>
      </div>
    </div>
  );
}
