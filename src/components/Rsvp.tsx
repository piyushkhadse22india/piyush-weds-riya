import { useState, type ReactNode } from "react";
import { Check, Heart, Sparkles } from "lucide-react";
import { functions, rsvp } from "../content";

const inputCls =
  "w-full rounded-xl border border-gold/40 bg-white/80 px-4 py-3 font-serif text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/20 transition";

const chip = (on: boolean) =>
  `rounded-xl border transition-all font-heading uppercase ${
    on ? "bg-gradient-to-r from-maroon to-rose text-white border-transparent shadow-lg scale-[1.02]" : "bg-white text-foreground/70 border-gold/40 hover:border-gold"
  }`;

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block font-heading text-[10px] tracking-[0.3em] uppercase text-maroon/80 mb-2">{label}</span>
      {children}
    </label>
  );
}

export function Rsvp() {
  const names = functions.map((f) => f.name);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [extra, setExtra] = useState(0);
  const [guestNames, setGuestNames] = useState<string[]>(Array(rsvp.maxExtraGuests).fill(""));
  const [chosen, setChosen] = useState<string[]>([names[names.length - 1]]);
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const toggle = (f: string) => setChosen((c) => (c.includes(f) ? c.filter((x) => x !== f) : [...c, f]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || state !== "idle") return;
    setState("sending");
    const guests = guestNames.slice(0, extra).map((g, i) => `Guest ${i + 1}: ${g.trim() || "—"}`).join(", ");
    const F = rsvp.fields;
    const fd = new FormData();
    fd.append(F.name, name.trim());
    fd.append(F.attending, attending === "yes" ? "YES I AM ATTENDING" : "NO, I AM NOT ATTENDING");
    fd.append(F.guests, String(attending === "yes" ? extra + 1 : 0));
    fd.append(
      F.additional,
      [`Attending: ${chosen.join(", ") || "—"}`, `Additional guests: ${attending === "yes" ? extra : 0}`, guests].filter(Boolean).join(" | "),
    );
    fd.append(F.email, email.trim());
    fd.append(F.whatsapp, phone.trim());
    fd.append(F.message, message.trim());
    if (rsvp.formUrl) {
      try { await fetch(rsvp.formUrl, { method: "POST", mode: "no-cors", body: fd }); } catch { /* ignore */ }
    }
    setTimeout(() => setState("sent"), 500);
  };

  return (
    <section className="relative flex items-start justify-center px-6 pt-[max(3rem,env(safe-area-inset-top))] pb-24 bg-gradient-to-b from-cream via-cream to-maroon/10 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-rose/40 text-xl animate-float-slow"
            style={{ left: `${(i * 83) % 100}%`, top: `${(i * 47) % 100}%`, animationDelay: `${(i % 5) * 0.7}s`, animationDuration: `${5 + (i % 4)}s` }}
          >
            ❦
          </span>
        ))}
      </div>
      <div className="relative max-w-2xl w-full animate-fade-up">
        <div className="text-center mb-6">
          <span className="font-heading text-xs tracking-[0.4em] text-gold uppercase">RSVP</span>
          <h2 className="font-display text-4xl md:text-5xl text-maroon mt-2">Kindly Respond</h2>
          <p className="font-serif italic text-foreground/70 mt-3">Your presence is the greatest gift of all</p>
        </div>
        <div className="relative rounded-3xl border border-gold/40 bg-white/85 backdrop-blur-md p-7 md:p-10 shadow-[0_30px_100px_-30px_rgba(139,90,30,0.4)]">
          {state === "sent" ? (
            <div className="text-center space-y-5 py-10 animate-scale-fade">
              <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-gold to-rose flex items-center justify-center shadow-lg animate-float-slow">
                <Check className="w-9 h-9 text-white" strokeWidth={3} />
              </div>
              <h3 className="font-display text-3xl md:text-4xl text-shimmer-gold">Thank You!</h3>
              <p className="font-serif italic text-lg text-foreground/80 max-w-md mx-auto">
                Your response has been received. We can't wait to celebrate this beautiful day with you.
              </p>
              <div className="flex items-center justify-center gap-2 text-gold">
                <Sparkles className="w-4 h-4" /> <span>❦</span> <Sparkles className="w-4 h-4" />
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-br from-rose to-maroon flex items-center justify-center shadow-lg animate-float-slow -mt-2">
                <Heart className="w-6 h-6 text-white fill-white" />
              </div>
              <Field label="Guest Name">
                <input required value={name} onChange={(e) => setName(e.target.value)} maxLength={100} className={inputCls} placeholder="Your full name" />
              </Field>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Phone Number">
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} className={inputCls} placeholder={rsvp.phonePlaceholder} />
                </Field>
                <Field label="Email (optional)">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={120} className={inputCls} placeholder="you@example.com" />
                </Field>
              </div>
              <Field label="Attendance">
                <div className="grid grid-cols-2 gap-3">
                  {(["yes", "no"] as const).map((v) => (
                    <button key={v} type="button" onClick={() => setAttending(v)} className={`${chip(attending === v)} px-4 py-3 tracking-[0.2em] text-[11px]`}>
                      {v === "yes" ? "Joyfully Accept" : "Regretfully Decline"}
                    </button>
                  ))}
                </div>
              </Field>
              {attending === "yes" && (
                <div className="animate-fade-up space-y-5">
                  <Field label="How many guests will be attending with you?">
                    <div className="grid grid-cols-4 gap-2">
                      {Array.from({ length: rsvp.maxExtraGuests + 1 }, (_, n) => (
                        <button key={n} type="button" onClick={() => setExtra(n)} className={`${chip(extra === n)} px-3 py-2.5 tracking-[0.15em] text-[10px]`}>
                          {n === 0 ? "Just me" : `+${n}`}
                        </button>
                      ))}
                    </div>
                  </Field>
                  {extra > 0 && (
                    <div className="space-y-4 animate-fade-up">
                      {Array.from({ length: extra }).map((_, i) => (
                        <Field key={i} label={`Guest ${i + 1} Name`}>
                          <input
                            value={guestNames[i]}
                            onChange={(e) => setGuestNames((g) => g.map((x, j) => (j === i ? e.target.value : x)))}
                            maxLength={100}
                            className={inputCls}
                            placeholder={`Name of guest ${i + 1}`}
                          />
                        </Field>
                      ))}
                    </div>
                  )}
                  <Field label="Functions You'll Attend">
                    <div className="grid grid-cols-3 gap-2">
                      {names.map((f) => (
                        <button key={f} type="button" onClick={() => toggle(f)} className={`${chip(chosen.includes(f))} px-3 py-2.5 tracking-[0.2em] text-[10px]`}>
                          {f}
                        </button>
                      ))}
                    </div>
                  </Field>
                </div>
              )}
              <Field label="A Message for the Couple">
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={500} rows={3} className={`${inputCls} resize-none`} placeholder="Your blessings, wishes or a sweet note..." />
              </Field>
              <button
                type="submit"
                disabled={state === "sending" || !name.trim()}
                className="w-full rounded-full bg-gradient-to-r from-maroon to-rose text-white px-8 py-3.5 font-heading tracking-[0.25em] text-xs uppercase shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {state === "sending" ? "Sending..." : "Confirm Your Presence"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
