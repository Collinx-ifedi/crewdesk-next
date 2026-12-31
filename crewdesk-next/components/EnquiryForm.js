'use client';
import { useEffect, useState } from 'react';
import { site } from '@/data/site';

const services = ["General enquiry", "Building construction", "Civil engineering", "Structural engineering and construction", "Commercial construction", "Residential construction", "Renovation and refurbishment", "Project management", "General contracting"];
const rules = {
  name: [(v) => v.trim().length >= 2, 'Enter your name.'],
  email: [(v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), 'Enter a valid email address.'],
  phone: [(v) => /^\+?[\d\s()-]{7,20}$/.test(v.trim()), 'Enter a valid phone number.'],
  message: [(v) => v.trim().length >= 20, 'Describe your project in at least 20 characters.'],
};

export default function EnquiryForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [service, setService] = useState(services[0]);
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('service');
    if (services.includes(wanted)) setService(wanted);
  }, []);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const found = {};
    for (const [key, [test, message]] of Object.entries(rules)) if (!test(data[key])) found[key] = message;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return form.elements[first].focus();
    if (data._honey) return;
    setBusy(true);
    setStatus('Sending…');
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: `Website enquiry: ${data.service}` }),
        signal: AbortSignal.timeout(30000),
      });
      const out = await res.json();
      if (!res.ok || String(out.success) !== 'true') throw new Error(out.message || 'The form service rejected the message.');
      form.reset();
      setStatus('Thank you. Your message has been sent.');
    } catch (err) {
      const reason = err.name === 'TimeoutError' ? 'The request timed out.' : err.message;
      setStatus(`Your message was not sent. ${reason} Please email ${site.email} directly.`);
    } finally {
      setBusy(false);
    }
  }

  const field = (name, label, type) => (
    <>
      <label htmlFor={name}>{label}</label>
      {type === 'textarea'
        ? <textarea id={name} name={name} rows={6} maxLength={1500} aria-invalid={!!errors[name]} />
        : <input id={name} name={name} type={type} maxLength={120} aria-invalid={!!errors[name]} />}
      <span className="error" aria-live="polite">{errors[name]}</span>
    </>
  );

  return (
    <form onSubmit={submit} noValidate>
      {field('name', 'Name', 'text')}
      {field('email', 'Email', 'email')}
      {field('phone', 'Phone number', 'tel')}
      <label htmlFor="service">Service</label>
      <select id="service" name="service" value={service} onChange={(e) => setService(e.target.value)}>
        {services.map((s) => <option key={s}>{s}</option>)}
      </select>
      {field('message', 'Message', 'textarea')}
      <div className="trap" aria-hidden="true"><input name="_honey" tabIndex={-1} autoComplete="off" /></div>
      <button className="btn" type="submit" disabled={busy}>Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
