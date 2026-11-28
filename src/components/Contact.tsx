import { useState } from "react"
import type { FormEvent } from "react"
import { CheckCircle2, Mail, MapPin, Send } from "lucide-react"
import { Container } from "@/components/Container"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { site } from "@/data/site"
import { sendContactMessage } from "@/lib/sendContactMessage"

type FormStatus = "idle" | "sending" | "sent" | "error"

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle")

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    setStatus("sending")

    try {
      await sendContactMessage({
        name: String(data.get("name") ?? "").trim(),
        email: String(data.get("email") ?? "").trim(),
        subject: String(data.get("subject") ?? "").trim(),
        message: String(data.get("message") ?? "").trim(),
      })
      setStatus("sent")
      form.reset()
      window.setTimeout(() => setStatus("idle"), 5000)
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="w-full py-space-3xl lg:py-space-4xl">
      <Container>
        <div className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12">
          <div className="flex flex-col gap-space-md lg:col-span-5">
            <div className="flex flex-col gap-space-sm">
              <span className="font-mono text-label-mono font-semibold tracking-wider text-primary uppercase">
                {site.contactEyebrow}
              </span>
              <h2 className="text-headline-lg leading-tight font-bold tracking-tight text-on-surface">
                {site.contactHeading}
              </h2>
            </div>
            <p className="text-body-base leading-relaxed text-on-surface-variant">
              {site.contactIntro}
            </p>

            <div className="flex flex-col gap-space-md pt-space-lg">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-space-sm text-body-sm font-medium text-on-surface transition-colors hover:text-primary"
              >
                <Mail
                  className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  aria-hidden
                />
                {site.email}
              </a>
              <p className="flex items-center gap-space-sm text-body-sm text-on-surface-variant">
                <MapPin
                  className="size-4 shrink-0 text-muted-foreground"
                  aria-hidden
                />
                {site.location}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-surface-container bg-surface-container-lowest p-space-lg shadow-sm md:p-space-xl">
              <h3 className="mb-space-md text-headline-sm font-bold text-on-surface">
                Send a Message
              </h3>
              <form className="space-y-space-md" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
                  <div className="space-y-1">
                    <Label htmlFor="contact-name" className="font-mono text-label-mono-sm">
                      Full Name <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="contact-name"
                      name="name"
                      required
                      placeholder="Ada Lovelace"
                      className="h-auto rounded-xl border-surface-container bg-surface-container-low px-space-md py-2.5"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="contact-email" className="font-mono text-label-mono-sm">
                      Email Address <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="ada@example.com"
                      className="h-auto rounded-xl border-surface-container bg-surface-container-low px-space-md py-2.5"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="contact-subject" className="font-mono text-label-mono-sm">
                    Subject{" "}
                    <span className="text-caption font-normal text-muted-foreground">
                      Optional
                    </span>
                  </Label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    placeholder="Software Engineering Inquiry / Project Collaboration"
                    className="h-auto rounded-xl border-surface-container bg-surface-container-low px-space-md py-2.5"
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="contact-message" className="font-mono text-label-mono-sm">
                    Message <span className="text-primary">*</span>
                  </Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Share a brief overview of your timeline, scope, or technical challenge..."
                    className="rounded-xl border-surface-container bg-surface-container-low px-space-md py-2.5"
                  />
                  <p className="pt-0.5 text-caption text-muted-foreground">
                    Typical turnaround time is within 24 business hours.
                  </p>
                </div>

                <div className="flex items-center justify-between gap-space-sm pt-space-xs">
                  <Button
                    type="submit"
                    disabled={status === "sending"}
                    className={
                      status === "sent"
                        ? "rounded-xl bg-success px-space-xl py-3 hover:bg-success"
                        : "rounded-xl px-space-xl py-3"
                    }
                  >
                    {status === "sending"
                      ? "Sending..."
                      : status === "sent"
                        ? "Message Sent"
                        : "Send Message"}
                    {status === "sent" ? (
                      <CheckCircle2 className="size-4" />
                    ) : status === "sending" ? null : (
                      <Send className="size-4" />
                    )}
                  </Button>
                  {status === "sent" ? (
                    <div className="flex items-center gap-1 text-caption text-success">
                      <CheckCircle2 className="size-4" />
                      Message sent successfully
                    </div>
                  ) : null}
                  {status === "error" ? (
                    <p className="text-caption text-destructive" role="alert">
                      Couldn’t send. Please try again.
                    </p>
                  ) : null}
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
