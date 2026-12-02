import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowLeft, MailOpen, MessageSquare, Search, Send } from "lucide-react";
import {
  Avatar,
  Card,
  EmptyState,
  PageHeader,
  inputClass,
} from "../../components/admin/AdminUI.jsx";
import { useAdminData } from "../../context/AdminDataContext.jsx";
import { formatDate } from "../../lib/format.js";
import { useDocumentTitle } from "../../lib/useDocumentTitle.js";

function formatStamp(value) {
  const date = new Date(value);
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  if (sameDay) {
    return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }
  return formatDate(value, { month: "short", day: "numeric" });
}

export default function AdminMessages() {
  useDocumentTitle("Admin messages");
  const { messages, guests, markMessageRead, markAllMessagesRead, replyToMessage } = useAdminData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState("");
  const [mobileShowThread, setMobileShowThread] = useState(false);

  const guestById = useMemo(
    () => Object.fromEntries(guests.map((guest) => [guest.id, guest])),
    [guests],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...messages]
      .map((message) => {
        const last = message.thread.at(-1);
        return { ...message, lastAt: last?.at ?? "" };
      })
      .sort((a, b) => new Date(b.lastAt) - new Date(a.lastAt))
      .filter((message) => {
        if (!q) return true;
        const guest = guestById[message.guestId];
        return [guest?.name, guest?.email, message.subject]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(q));
      });
  }, [guestById, messages, query]);

  const selectedId = searchParams.get("thread");
  const selected =
    filtered.find((message) => message.id === selectedId) ?? filtered[0] ?? null;

  useEffect(() => {
    if (!selected) return;
    if (selectedId !== selected.id) {
      setSearchParams({ thread: selected.id }, { replace: true });
    }
  }, [selected, selectedId, setSearchParams]);

  useEffect(() => {
    if (selected && !selected.read) {
      markMessageRead(selected.id, true);
    }
  }, [markMessageRead, selected]);

  const sendReply = (event) => {
    event.preventDefault();
    if (!selected || !reply.trim()) return;
    replyToMessage(selected.id, reply);
    setReply("");
  };

  return (
    <div>
      <PageHeader
        eyebrow="Messages"
        title="Messages"
        description="Guest conversations, questions, and requests — all in one place."
        actions={
          <button
            type="button"
            onClick={markAllMessagesRead}
            className="inline-flex items-center gap-2 rounded-[10px] border border-[#e0e0e0] bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[rgb(51 51 51 / 0.8)] transition hover:bg-[#ffffff]"
          >
            <MailOpen size={14} /> Mark all read
          </button>
        }
      />

      <Card className="overflow-hidden">
        <div className="grid min-h-[620px] lg:grid-cols-[340px_minmax(0,1fr)]">
          <div className={`border-b border-[#e0e0e0] lg:border-b-0 lg:border-r ${mobileShowThread ? "hidden lg:block" : "block"}`}>
            <div className="border-b border-[#e0e0e0] p-4">
              <label className="relative block">
                <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[rgb(51 51 51 / 0.4)]" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search messages"
                  className={`${inputClass} pl-10`}
                />
              </label>
            </div>
            <div className="max-h-[560px] overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="p-6 text-[13px] text-[rgb(51 51 51 / 0.55)]">No conversations found.</div>
              ) : (
                filtered.map((message) => {
                  const guest = guestById[message.guestId];
                  const last = message.thread.at(-1);
                  const active = selected?.id === message.id;
                  return (
                    <button
                      key={message.id}
                      type="button"
                      onClick={() => {
                        setSearchParams({ thread: message.id });
                        setMobileShowThread(true);
                      }}
                      className={`flex w-full gap-3 border-b border-[#f0ebe1] px-4 py-4 text-left transition ${
                        active ? "bg-[#f5f5f5]" : "hover:bg-[#ffffff]"
                      }`}
                    >
                      <Avatar name={guest?.name} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-[13px] font-medium text-[#1a1a1a]">{guest?.name}</p>
                          {!message.read ? <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /> : null}
                          <span className="ml-auto shrink-0 text-[10px] text-[rgb(51 51 51 / 0.4)]">{formatStamp(last?.at)}</span>
                        </div>
                        <p className="truncate text-[12px] text-[rgb(51 51 51 / 0.8)]">{message.subject}</p>
                        <p className="mt-0.5 truncate text-[11px] text-[rgb(51 51 51 / 0.4)]">{last?.body}</p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className={`min-h-[420px] flex-col ${mobileShowThread ? "flex" : "hidden lg:flex"}`}>
            {!selected ? (
              <EmptyState icon={MessageSquare} title="No message selected" description="Choose a conversation to read and reply." />
            ) : (
              <>
                <div className="border-b border-[#e0e0e0] px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setMobileShowThread(false)}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e0e0e0] text-[rgb(51 51 51 / 0.7)] hover:bg-[#f5f5f5] lg:hidden"
                      aria-label="Back to messages"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <Avatar name={guestById[selected.guestId]?.name} />
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-medium text-[#1a1a1a]">{guestById[selected.guestId]?.name}</p>
                      <p className="truncate text-[12px] text-[rgb(51 51 51 / 0.55)]">{selected.subject} · {selected.channel}</p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto bg-[#ffffff] px-5 py-5 sm:px-6">
                  {selected.thread.map((entry) => {
                    const fromAdmin = entry.from === "admin";
                    return (
                      <div key={entry.id} className={`flex ${fromAdmin ? "justify-end" : "justify-start"}`}>
                        <div className={`max-w-[85%] rounded-[14px] px-4 py-3 text-[13px] leading-6 shadow-sm ${
                          fromAdmin
                            ? "bg-brand text-[#ffffff]"
                            : "border border-[#e0e0e0] bg-white text-[rgb(51 51 51 / 0.9)]"
                        }`}>
                          <p>{entry.body}</p>
                          <p className={`mt-2 text-[10px] uppercase tracking-[0.1em] ${fromAdmin ? "text-[#ffffff]/55" : "text-[rgb(51 51 51 / 0.4)]"}`}>
                            {fromAdmin ? "You" : guestById[selected.guestId]?.name?.split(" ")[0] || "Guest"} · {formatStamp(entry.at)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <form onSubmit={sendReply} className="border-t border-[#e0e0e0] bg-white p-4 sm:p-5">
                  <label className="relative block">
                    <span className="sr-only">Reply</span>
                    <textarea
                      value={reply}
                      onChange={(event) => setReply(event.target.value)}
                      placeholder="Write a thoughtful reply..."
                      className={`${inputClass} min-h-[96px] resize-y`}
                    />
                  </label>
                  <div className="mt-3 flex justify-end">
                    <button
                      type="submit"
                      disabled={!reply.trim()}
                      className="inline-flex items-center gap-2 rounded-[10px] bg-brand px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff] transition hover:bg-clay-dark disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <Send size={14} /> Send reply
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
