import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

// -------------------------------------------------------
// HOW TO SETUP (Free):
// 1. Go to https://www.emailjs.com and create free account
// 2. Add Email Service (Gmail etc) → copy SERVICE_ID
// 3. Create Email Template → copy TEMPLATE_ID
//    Template variables: {{from_name}}, {{from_email}}, {{message}}, {{to_email}}
// 4. Go to Account → copy PUBLIC_KEY
// 5. Replace the values below
// -------------------------------------------------------
const EMAILJS_SERVICE_ID =import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID =import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY =import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function ContactForm({ contactEmail, themeColor }) {
  const formRef = useRef()
  const color = themeColor || '#7c3aed'

  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!fields.name || !fields.email || !fields.message) return

    // Check if EmailJS is configured
    if (
      EMAILJS_SERVICE_ID === 'your_emailjs_service_id' ||
      EMAILJS_TEMPLATE_ID === 'your_emailjs_template_id' ||
      EMAILJS_PUBLIC_KEY === 'your_emailjs_public_key'
    ) {
      setStatus('error')
      setErrorMsg('EmailJS not configured yet. Please set up SERVICE_ID, TEMPLATE_ID and PUBLIC_KEY in ContactForm.jsx')
      return
    }

    setStatus('sending')
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
    setFields({ name: '', email: '', message: '' })
    } catch (err) {
      console.error('EmailJS Error:', err)
      setStatus('error')
      setErrorMsg(`Failed to send: ${err?.text || err?.message || 'Unknown error'}`)
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-6">
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"
          style={{ backgroundColor: `${color}20` }}>
          <svg className="w-7 h-7" style={{ color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="font-semibold text-gray-900 dark:text-white text-sm">Message Sent!</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Thanks for reaching out. I'll get back to you soon.</p>
        <button onClick={() => setStatus('idle')}
          className="mt-3 text-xs font-medium underline" style={{ color }}>
          Send another
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-2">
      {/* Hidden field for recipient email */}
      <input type="hidden" name="to_email" value={contactEmail || ''} />

      <input
        name="name"
        value={fields.name}
        onChange={handleChange}
        required
        className="w-full px-3 py-2 text-xs border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
        style={{ '--tw-ring-color': color }}
        placeholder="Your name"
      />
      <input
        name="email"
        type="email"
        value={fields.email}
        onChange={handleChange}
        required
        className="w-full px-3 py-2 text-xs border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
        placeholder="Your email"
      />
      <textarea
        name="message"
        value={fields.message}
        onChange={handleChange}
        required
        rows={3}
        className="w-full px-3 py-2 text-xs border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 resize-none transition-all"
        placeholder="Your message..."
      />

      {status === 'error' && (
        <p className="text-xs text-red-500 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg">
          ⚠️ {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full py-2 text-xs font-semibold text-white rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2"
        style={{ backgroundColor: color }}
      >
        {status === 'sending' ? (
          <>
            <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Sending...
          </>
        ) : 'Send Message'}
      </button>
    </form>
  )
}
