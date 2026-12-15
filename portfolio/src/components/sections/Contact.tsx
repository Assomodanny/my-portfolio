import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Mail, MessageCircle, Send } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import SocialLinks from '../ui/SocialLinks'
import { PROFILE } from '../../data/profile'
import type { ContactFormData } from '../../types'

const EMPTY_FORM: ContactFormData = { name: '', email: '', message: '' }

const WHATSAPP_MESSAGE = `Hello ${PROFILE.firstName}, I saw your portfolio and I'd like to talk about a website project.`
const WHATSAPP_URL = `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

const fieldStyles =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-accent-500 dark:border-slate-700 dark:bg-slate-950'

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM)

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name} (${form.email})`,
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setForm(EMPTY_FORM)
  }

  return (
    <section id="contact" className="scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow="Contact" title="Let's build your website" />

        <Reveal>
          <div className="text-center">
            <p className="mx-auto max-w-md text-slate-600 dark:text-slate-400">
              Have a website or project in mind? Reach me directly:
            </p>
            <ul className="mt-8 grid gap-4 text-left sm:grid-cols-2">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex h-full items-center gap-4 rounded-2xl border border-slate-200 p-5 transition-all hover:-translate-y-1 hover:border-accent-500 dark:border-slate-800"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-500">
                    <Mail size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Email
                    </span>
                    <span className="block break-words text-sm font-medium">
                      {PROFILE.email}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full items-center gap-4 rounded-2xl border border-slate-200 p-5 transition-all hover:-translate-y-1 hover:border-accent-500 dark:border-slate-800"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-500">
                    <MessageCircle size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-widest text-slate-500">
                      WhatsApp
                    </span>
                    <span className="block text-sm font-medium">
                      {PROFILE.whatsappDisplay}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button href={`mailto:${PROFILE.email}`}>
                <Mail size={16} />
                Email Me
              </Button>
              <Button href={WHATSAPP_URL} variant="outline" external>
                <MessageCircle size={16} />
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mb-6 mt-16 text-center text-sm font-semibold uppercase tracking-widest text-slate-500">
            Or send me a message here
          </p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className={fieldStyles}
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className={fieldStyles}
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                className={fieldStyles}
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-600"
            >
              <Send size={16} />
              Send Message
            </button>
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <SocialLinks className="mt-12 justify-center" />
        </Reveal>
      </div>
    </section>
  )
}