import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { sendMessage } from '../../sendMessage'

const fields = [
  ['from_name', 'Name', 'text', 100, 'Your full name', 'name'],
  ['from_email', 'Email', 'email', 254, 'you@example.com', 'email'],
  ['subject', 'Subject', 'text', 150, 'What’s this about?'],
  ['message', 'Message', 'textarea', 4000, 'Tell me about the role or project…'],
]

function fieldError(input, label) {
  if (!input.value.trim()) return label + ' is required.'
  if (input.validity.typeMismatch) return 'Enter a valid email address.'
  return ''
}

export default function Contact() {
  const busy = useRef(false)
  const [status, setStatus] = useState('')
  const [errors, setErrors] = useState({})
  async function submit(event) {
    event.preventDefault()
    if (busy.current) return
    const form = event.currentTarget
    const nextErrors = {}
    for (const [name, label] of fields) {
      const input = form.elements.namedItem(name)
      input.value = input.value.trim()
      const error = fieldError(input, label)
      if (error) nextErrors[name] = error
    }
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      form.elements.namedItem(firstError).focus()
      return
    }
    busy.current = true
    setStatus('sending')
    try {
      await sendMessage(form)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    } finally {
      busy.current = false
    }
  }
  const sending = status === 'sending'
  return <section id="contact" className="block-pad">
    <div className="wrap split">
      <div><p className="label">Contact</p><h2>Get in touch</h2>
        <p className="lead">Hiring for a frontend role or have a question about my work? Send me a message.</p>
      </div>
      <form noValidate onSubmit={submit} aria-busy={sending}>
        {fields.map(([name, label, type, maxLength, placeholder, autoComplete]) => {
          const Field = type === 'textarea' ? 'textarea' : 'input'
          return <label key={name}>{label}
            <Field type={Field === 'input' ? type : undefined} name={name} maxLength={maxLength}
              placeholder={placeholder} autoComplete={autoComplete} required readOnly={sending}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? name + '-error' : undefined}
              onChange={event => {
                setStatus('')
                if (name in errors) setErrors({ ...errors, [name]: fieldError(event.target, label) })
              }}/>
            {errors[name] && <span className="field-error" id={name + '-error'} role="alert">{errors[name]}</span>}
          </label>
        })}
        <button className="btn primary" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'} <ArrowUpRight/>
        </button>
        <p role="status" aria-live="polite">
          {status === 'sent' && 'Thank you. Your message was sent.'}
          {status === 'error' && 'Your message could not be sent. Please try again.'}
        </p>
      </form>
    </div>
  </section>
}
