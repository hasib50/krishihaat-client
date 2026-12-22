"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/apiFetch";

const ideas = ["I need 10 kg of good mango in Dhaka this month", "Which rice batch is the cheapest?", "How do I store hilsa at home?"];
const batchLink = /(\[[^\]]+\]\(\/batches\/[a-f0-9]{24}\))/;

// Turns [Title](/batches/ID) into a real link. Everything else stays plain text.
function Message({ text }) {
  return text.split(batchLink).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/batches\/[a-f0-9]{24})\)$/);
    return m ? <Link key={i} href={m[2]} className="link font-semibold text-primary">{m[1]}</Link> : <span key={i}>{part}</span>;
  });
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
      const { reply } = await apiFetch("/api/ai/chat", { method: "POST", body: JSON.stringify({ messages: next }) });
      setMessages([...next, { role: "model", text: reply }]);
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
    <div className="wrap max-w-2xl py-12">
      <h1 className="heading">Harvest Assistant <span className="badge badge-secondary align-middle">AI</span></h1>
      <p className="mb-6 opacity-70">Tell me your kg, budget or district. I suggest open batches from KrishiHaat.</p>
      <div className="flex h-[28rem] flex-col gap-3 overflow-y-auto rounded-box border border-base-300 bg-white p-5">
        {messages.length === 0 && (
          <div className="m-auto flex flex-wrap justify-center gap-2">
            {ideas.map((q) => <button key={q} onClick={() => send(q)} className="btn btn-sm btn-outline">{q}</button>)}
          </div>
        )}
        {messages.map((m, i) => (
          <p key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-box px-4 py-2 ${m.role === "user" ? "self-end bg-primary text-white" : "self-start bg-base-200"}`}>
            <Message text={m.text} />
          </p>
        ))}
        {busy && <div className="self-start rounded-box bg-base-200 px-4 py-3"><span className="loading loading-dots loading-sm" aria-label="The assistant is thinking" /></div>}
        <div ref={end} />
      </div>
      {error && <p role="alert" className="mt-3 rounded-box bg-error/10 p-3 text-error">{error}</p>}
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="mt-4 flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Ask about a crop, district or budget" aria-label="Your question" className="input input-bordered flex-1 bg-white" />
        <button disabled={busy || !input.trim()} className="btn btn-primary" aria-label="Send"><Send size={18} /></button>
      </form>
    </div>
  );
}
