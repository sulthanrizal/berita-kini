"use client";

import { useEffect, useState } from "react";

type Comment = {
  id: string;
  author: string;
  text: string;
  ts: number;
  parentId?: string;
};

function storageKey(articleUrl: string) {
  return `bk-komentar:${articleUrl}`;
}

function load(url: string): Comment[] {
  try {
    const raw = localStorage.getItem(storageKey(url));
    return raw ? (JSON.parse(raw) as Comment[]) : [];
  } catch {
    return [];
  }
}

function save(url: string, list: Comment[]) {
  try {
    localStorage.setItem(storageKey(url), JSON.stringify(list));
  } catch {
    /* penyimpanan tidak tersedia — abaikan */
  }
}

const MAX = 50;
const MAX_REPLY = 200;

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "baru saja";
  if (m < 60) return `${m} menit lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  return `${Math.floor(h / 24)} hari lalu`;
}

function Avatar({ seed }: { seed: string }) {
  const hues = [210, 160, 25, 280, 340, 90];
  const h = hues[[...seed].reduce((a, c) => a + c.charCodeAt(0), 0) % hues.length];
  return (
    <div
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
      style={{ background: `hsl(${h} 60% 45%)` }}
    >
      {seed.trim().charAt(0).toUpperCase() || "?"}
    </div>
  );
}

export default function Comments({ articleUrl }: { articleUrl: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setComments(load(articleUrl));
    setLoaded(true);
  }, [articleUrl]);

  const push = (c: Comment) => {
    const next = [...comments, c];
    setComments(next);
    save(articleUrl, next);
  };

  const submit = () => {
    const t = text.trim();
    if (!t) return;
    push({ id: crypto.randomUUID(), author: "Pengunjung", text: t, ts: Date.now() });
    setText("");
  };

  const submitReply = (parentId: string) => {
    const t = replyText.trim();
    if (!t) return;
    push({
      id: crypto.randomUUID(),
      author: "Pengunjung",
      text: t,
      ts: Date.now(),
      parentId,
    });
    setReplyText("");
    setReplyTo(null);
  };

  const roots = comments.filter((c) => !c.parentId);
  const repliesOf = (id: string) => comments.filter((c) => c.parentId === id);

  return (
    <section className="mt-14">
      <h2 className="section-bar text-xl font-bold text-ink md:text-2xl">
        Komentar
      </h2>

      {/* Form */}
      <div className="mt-6 flex gap-4">
        <Avatar seed="Pengunjung" />
        <div className="flex-1">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, MAX))}
            placeholder="Apa yang ingin anda tanyakan?"
            rows={4}
            className="w-full resize-none rounded-lg border border-divider bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink-3 focus:border-primary"
          />
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-ink-3">{text.length}/{MAX}</span>
            <button
              onClick={submit}
              disabled={!text.trim()}
              className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-40"
            >
              Kirim
            </button>
          </div>
        </div>
      </div>

      {/* Daftar komentar */}
      <div className="mt-8 space-y-8">
        {!loaded ? null : roots.length === 0 ? (
          <p className="text-sm text-ink-3">
            Belum ada komentar. Jadilah yang pertama berkomentar!
          </p>
        ) : (
          roots.map((c) => (
            <div key={c.id} className="border-b border-divider pb-6">
              <div className="flex gap-3">
                <Avatar seed={c.author} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm">
                    <span className="font-semibold text-ink">{c.author}</span>
                    <span className="mx-2 text-ink-3">•</span>
                    <span className="text-xs text-ink-3">
                      {new Date(c.ts).toLocaleDateString("id-ID")}{" "}
                      {new Date(c.ts).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{c.text}</p>
                  <button
                    onClick={() => {
                      setReplyTo(replyTo === c.id ? null : c.id);
                      setReplyText("");
                    }}
                    className="mt-2 text-xs font-medium text-primary hover:underline"
                  >
                    Balas
                  </button>

                  {replyTo === c.id && (
                    <div className="mt-3 flex gap-3">
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value.slice(0, MAX_REPLY))}
                        placeholder="Tulis balasan..."
                        rows={2}
                        className="flex-1 resize-none rounded-lg border border-divider bg-white px-3 py-2 text-sm outline-none focus:border-primary"
                      />
                      <button
                        onClick={() => submitReply(c.id)}
                        disabled={!replyText.trim()}
                        className="self-start rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white hover:bg-primary-dark disabled:opacity-40"
                      >
                        Kirim
                      </button>
                    </div>
                  )}

                  {repliesOf(c.id).length > 0 && (
                    <div className="mt-4 space-y-4 border-l-2 border-divider pl-4">
                      {repliesOf(c.id).map((r) => (
                        <div key={r.id} className="flex gap-3">
                          <Avatar seed={r.author} />
                          <div>
                            <p className="text-sm">
                              <span className="font-semibold text-ink">{r.author}</span>
                              <span className="mx-2 text-ink-3">•</span>
                              <span className="text-xs text-ink-3">{timeAgo(r.ts)}</span>
                            </p>
                            <p className="mt-1 text-sm text-ink-2">{r.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
