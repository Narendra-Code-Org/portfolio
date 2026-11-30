import { FormEvent, useState } from "react";
import { profile } from "../data/content";
import Section from "./Section";

type Status = "idle" | "sending" | "sent" | "error";

const field = "mt-1 w-full rounded border border-line bg-white px-3 py-2 text-sm";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // honeypot: bots fill this hidden field
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: "New message from your portfolio",
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="contact" title="Contact">
      <p className="max-w-md text-muted">
        Hiring, collaborating or just curious? Send a message, or write to{" "}
        <a className="font-semibold text-accent hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
      <form onSubmit={onSubmit} className="mt-6 max-w-md space-y-4">
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
        <label className="block text-sm font-medium">Name
          <input name="name" required className={field} autoComplete="name" />
        </label>
        <label className="block text-sm font-medium">Email
          <input name="email" type="email" required className={field} autoComplete="email" />
        </label>
        <label className="block text-sm font-medium">Message
          <textarea name="message" required rows={5} className={field} />
        </label>
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="text-sm">
          {status === "sent" && "Message sent. I'll reply by email."}
          {status === "error" && "Couldn't send the message. Check your connection or email me directly."}
        </p>
      </form>
    </Section>
  );
}
