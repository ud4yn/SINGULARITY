import {
  useEffect,
  useState,
  type FormEvent,
} from 'react'
import { contactConfig } from '../../data/content'
import { SectionHeading } from './SectionHeading'

type ContactSectionProps = {
  goTo: (id: string) => void
}

type FormValues = {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const emptyValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const channelOrder = ['github', 'linkedin', 'email', 'resume'] as const

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) {
    errors.name = 'Enter your name.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Add a short subject.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Write at least 10 characters.'
  }
  return errors
}

export function ContactSection({ goTo }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<
    'idle' | 'preparing' | 'error'
  >('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [year, setYear] = useState(() => new Date().getFullYear())

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status !== 'idle') {
      setStatus('idle')
      setStatusMessage('')
    }
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setStatusMessage('Check the highlighted fields before transmitting.')
      return
    }

    if (!contactConfig.email.url) {
      setStatus('error')
      setStatusMessage(
        'Email delivery is not configured yet. Please use GitHub or LinkedIn.',
      )
      return
    }

    setStatus('preparing')
    setStatusMessage(
      'Preparing your email app. Review and send from there.',
    )
    const subject = encodeURIComponent(values.subject.trim())
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    )
    window.location.href = `mailto:${contactConfig.email.url}?subject=${subject}&body=${body}`
  }

  return (
    <section id="transmission" className="section contact-section">
      <div className="section-shell">
        <SectionHeading
          index="07"
          label="Transmission"
          title="LET'S CONNECT."
        />

        <div className="transmission-hero">
          <div className="transmission-copy">
            <span className="transmission-kicker">
              TRANSMISSION ESTABLISHED
            </span>
            <p>
              Every journey leads somewhere. This is where ideas turn into
              conversations, collaborations and new possibilities.
            </p>
            <p>
              Have an interesting idea, a project worth building, an
              opportunity to explore or simply want to talk about technology?
            </p>
            <strong>I&apos;d love to hear from you.</strong>
          </div>

          <div className="transmission-beacon" aria-hidden="true">
            <span className="beacon-core" />
            <span className="beacon-ring beacon-ring-one" />
            <span className="beacon-ring beacon-ring-two" />
            <span className="beacon-ring beacon-ring-three" />
            <i className="signal-particle signal-particle-one" />
            <i className="signal-particle signal-particle-two" />
            <i className="signal-particle signal-particle-three" />
          </div>
        </div>

        <div className="contact-channels">
          {channelOrder.map((channelId, index) => {
            const channel = contactConfig[channelId]
            const configured = Boolean(channel.url)
            const content = (
              <>
                <span className="channel-index">0{index + 1}</span>
                <span className="channel-title">{channel.title}</span>
                <p>{channel.description}</p>
                <span className="channel-action">
                  {configured
                    ? channel.title === 'EMAIL'
                      ? 'OPEN EMAIL'
                      : 'OPEN CHANNEL'
                    : channel.unavailableLabel}
                </span>
              </>
            )

            return configured ? (
              <a
                key={channel.id}
                className="contact-channel"
                href={
                  channel.id === 'email'
                    ? `mailto:${channel.url}`
                    : channel.url
                }
                target={
                  channel.id === 'email' ? undefined : '_blank'
                }
                rel={
                  channel.id === 'email' ? undefined : 'noreferrer'
                }
              >
                {content}
              </a>
            ) : (
              <div
                key={channel.id}
                className="contact-channel is-unavailable"
                aria-label={`${channel.title}: ${channel.unavailableLabel}`}
              >
                {content}
              </div>
            )
          })}
        </div>

        <div className="transmission-form-layout">
          <div className="form-introduction">
            <span>OPTIONAL CONTACT FORM</span>
            <h3>BEGIN A TRANSMISSION.</h3>
            <p>
              The form prepares a message for your email application. It does
              not claim to send a message through a server.
            </p>
          </div>

          <form
            className={
              status === 'preparing'
                ? 'transmission-form is-preparing'
                : 'transmission-form'
            }
            onSubmit={submit}
            noValidate
          >
            <div className="form-row">
              <label>
                <span>NAME</span>
                <input
                  type="text"
                  value={values.name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  onChange={(event) =>
                    updateField('name', event.target.value)
                  }
                  placeholder="Your name"
                />
                {errors.name && (
                  <small id="name-error">{errors.name}</small>
                )}
              </label>
              <label>
                <span>EMAIL</span>
                <input
                  type="email"
                  value={values.email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'email-error' : undefined
                  }
                  onChange={(event) =>
                    updateField('email', event.target.value)
                  }
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <small id="email-error">{errors.email}</small>
                )}
              </label>
            </div>
            <label>
              <span>SUBJECT</span>
              <input
                type="text"
                value={values.subject}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? 'subject-error' : undefined
                }
                onChange={(event) =>
                  updateField('subject', event.target.value)
                }
                placeholder="What would you like to explore?"
              />
              {errors.subject && (
                <small id="subject-error">{errors.subject}</small>
              )}
            </label>
            <label>
              <span>MESSAGE</span>
              <textarea
                value={values.message}
                rows={5}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'message-error' : undefined
                }
                onChange={(event) =>
                  updateField('message', event.target.value)
                }
                placeholder="Tell me about the idea..."
              />
              {errors.message && (
                <small id="message-error">{errors.message}</small>
              )}
            </label>
            <div className="form-footer">
              <button type="submit">SEND TRANSMISSION</button>
              <p
                className={
                  status === 'error'
                    ? 'form-status is-error'
                    : 'form-status'
                }
                role="status"
                aria-live="polite"
              >
                {statusMessage ||
                  'No server is used. A configured email address opens your mail application.'}
              </p>
            </div>
          </form>
        </div>

        <div className="final-transmission">
          <span>THE SIGNAL DOESN&apos;T END HERE.</span>
          <h3>Curiosity brought me here.</h3>
          <p>The next chapter is still being written.</p>
          <strong>Let&apos;s build something meaningful.</strong>
          <button type="button" onClick={() => goTo('departure')}>
            BACK TO BEGINNING
          </button>
        </div>

        <footer className="contact-footer">
          <div>
            <strong>SINGULARITY</strong>
            <span>BUILDING BEYOND LIMITS.</span>
          </div>
          <p>Designed and developed with curiosity.</p>
          <nav aria-label="Footer links">
            {contactConfig.github.url && (
              <a
                href={contactConfig.github.url}
                target="_blank"
                rel="noreferrer"
              >
                GITHUB
              </a>
            )}
            {contactConfig.linkedin.url && (
              <a
                href={contactConfig.linkedin.url}
                target="_blank"
                rel="noreferrer"
              >
                LINKEDIN
              </a>
            )}
            {contactConfig.email.url && (
              <a href={`mailto:${contactConfig.email.url}`}>EMAIL</a>
            )}
            <button type="button" onClick={() => goTo('departure')}>
              BACK TO TOP
            </button>
          </nav>
          <span className="copyright">© {year} SINGULARITY</span>
        </footer>
      </div>
    </section>
  )
}
