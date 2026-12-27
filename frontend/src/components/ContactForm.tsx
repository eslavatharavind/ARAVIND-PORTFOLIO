import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { profile } from '@/data/profile';

const ContactForm = () => {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState('sending');
    try {
      await emailjs.send(
        'service_bapuuds',
        'template_r3rtv5n',
        {
          from_name: data.get('name'),
          from_email: data.get('email'),
          subject: data.get('subject'),
          message: data.get('message'),
        },
        'EvvqHDSU_6TAyPFwM',
      );
      form.reset();
      setState('sent');
    } catch (err) {
      console.error('EmailJS error:', err);
      setState('failed');
    }
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label className="wide">Subject<input name="subject" required /></label>
      <label className="wide">Message<textarea name="message" rows={5} required /></label>
      <button className="btn btn-solid" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p role="status">
        {state === 'sent' && 'Message sent. Thank you for writing.'}
        {state === 'failed' && <>The message didn't go through. Please email <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.</>}
      </p>
    </form>
  );
};

export default ContactForm;
